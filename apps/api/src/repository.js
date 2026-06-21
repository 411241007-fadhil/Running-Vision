import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pool } from "./db.js";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../..",
);

const newsletterQueuePath = path.join(
  projectRoot,
  "database",
  ".newsletter-queue.json",
);

let queueOperation = Promise.resolve();

const resourceConfig = {
  ideas: {
    table: "ideas",
    fields: [
      "slug",
      "title",
      "summary",
      "category",
      "status",
      "image",
      "external_url",
    ],
  },
  articles: {
    table: "articles",
    fields: [
      "slug",
      "title",
      "excerpt",
      "body",
      "category",
      "status",
      "image",
      "external_url",
    ],
  },
};

const listQueries = {
  home: `
    SELECT *
    FROM home_stories
    WHERE status = 'published'
    ORDER BY position ASC, created_at DESC
  `,
  ideas: `
    SELECT *
    FROM ideas
    WHERE status = 'published'
    ORDER BY featured DESC, created_at DESC
  `,
  articles: `
    SELECT *
    FROM articles
    WHERE status = 'published'
    ORDER BY featured DESC, published_at DESC, created_at DESC
  `,
  music: `
    SELECT *
    FROM music_tracks
    WHERE status = 'published'
    ORDER BY position ASC, created_at DESC
  `,
  videos: `
    SELECT *
    FROM videos
    WHERE status = 'published'
    ORDER BY position ASC, created_at DESC
  `,
};

function toApi(row) {
  return {
    ...row,
    externalUrl: row.external_url ?? null,
    coverImage: row.cover_image ?? row.coverImage,
    youtubeUrl: row.youtube_url ?? row.youtubeUrl,
  };
}

function toDb(payload) {
  return {
    ...payload,
    external_url: payload.externalUrl ?? null,
  };
}

function createServiceError(message = "Database unavailable") {
  const error = new Error(message);
  error.status = 503;
  error.expose = true;
  return error;
}

function createConflictError(message = "Resource already exists") {
  const error = new Error(message);
  error.status = 409;
  error.expose = true;
  return error;
}

function isDatabaseError(error) {
  return [
    "ECONNREFUSED",
    "ETIMEDOUT",
    "EHOSTUNREACH",
    "PROTOCOL_CONNECTION_LOST",
    "ER_BAD_DB_ERROR",
    "ER_NO_SUCH_TABLE",
  ].includes(error.code);
}

export async function listResource(resource) {
  const query = listQueries[resource];
  if (!query) return [];

  try {
    const [rows] = await pool.query(query);
    return rows.map(toApi);
  } catch (error) {
    console.error(`Failed to list resource "${resource}":`, error.message);
    return [];
  }
}

export async function getHomeContent() {
  const [stories, watch] = await Promise.all([
    listResource("home"),
    listResource("videos"),
  ]);

  return {
    stories,
    watch: watch.slice(0, 4),
  };
}

export async function getBySlug(resource, slug) {
  const config = resourceConfig[resource];
  if (!config) return null;

  try {
    const [rows] = await pool.execute(
      `SELECT * FROM ${config.table} WHERE slug = ? LIMIT 1`,
      [slug],
    );

    return rows[0] ? toApi(rows[0]) : null;
  } catch (error) {
    console.error(
      `Failed to fetch "${resource}" with slug "${slug}":`,
      error.message,
    );
    return null;
  }
}

export async function createResource(resource, payload) {
  const config = resourceConfig[resource];

  if (!config) {
    throw createServiceError("Unsupported resource");
  }

  const dbPayload = toDb(payload);
  const values = config.fields.map((field) => dbPayload[field] ?? null);
  const placeholders = config.fields.map(() => "?").join(", ");

  try {
    const [result] = await pool.execute(
      `INSERT INTO ${config.table} (${config.fields.join(", ")})
       VALUES (${placeholders})`,
      values,
    );

    return {
      id: result.insertId,
      ...payload,
    };
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      throw createConflictError("Slug sudah digunakan, silakan pilih slug lain.");
    }

    if (isDatabaseError(error)) {
      throw createServiceError();
    }

    throw error;
  }
}

export async function updateResource(resource, slug, payload) {
  const config = resourceConfig[resource];

  if (!config) {
    throw createServiceError("Unsupported resource");
  }

  const dbPayload = toDb(payload);
  const setClause = config.fields.map((field) => `${field} = ?`).join(", ");
  const values = [
    ...config.fields.map((field) => dbPayload[field] ?? null),
    slug,
  ];

  try {
    const [result] = await pool.execute(
      `UPDATE ${config.table}
       SET ${setClause}, updated_at = CURRENT_TIMESTAMP
       WHERE slug = ?`,
      values,
    );

    if (!result.affectedRows) return null;

    return getBySlug(resource, payload.slug);
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      throw createConflictError("Slug sudah digunakan, silakan pilih slug lain.");
    }

    if (isDatabaseError(error)) {
      throw createServiceError();
    }

    throw error;
  }
}

export async function deleteResource(resource, slug) {
  const config = resourceConfig[resource];

  if (!config) {
    throw createServiceError("Unsupported resource");
  }

  try {
    const [result] = await pool.execute(
      `DELETE FROM ${config.table} WHERE slug = ?`,
      [slug],
    );

    return result.affectedRows > 0;
  } catch (error) {
    if (isDatabaseError(error)) {
      throw createServiceError();
    }

    throw error;
  }
}

export async function createSubscriber(email) {
  try {
    await flushPendingSubscribers();

    const [result] = await pool.execute(
      "INSERT INTO newsletter_subscribers (email) VALUES (?)",
      [email],
    );

    const [rows] = await pool.execute(
      "SELECT id, email, created_at FROM newsletter_subscribers WHERE id = ?",
      [result.insertId],
    );

    return {
      subscriber: rows[0],
      alreadySubscribed: false,
      pending: false,
    };
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      const [rows] = await pool.execute(
        "SELECT id, email, created_at FROM newsletter_subscribers WHERE email = ? LIMIT 1",
        [email],
      );

      return {
        subscriber: rows[0],
        alreadySubscribed: true,
        pending: false,
      };
    }

    if (isDatabaseError(error)) {
      return enqueueSubscriber(email);
    }

    throw error;
  }
}

async function readPendingSubscribers() {
  try {
    return JSON.parse(await fs.readFile(newsletterQueuePath, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

async function writePendingSubscribers(entries) {
  await fs.mkdir(path.dirname(newsletterQueuePath), {
    recursive: true,
  });

  await fs.writeFile(
    newsletterQueuePath,
    `${JSON.stringify(entries, null, 2)}\n`,
    "utf8",
  );
}

function enqueueSubscriber(email) {
  let result;

  queueOperation = queueOperation.then(async () => {
    const entries = await readPendingSubscribers();
    const existing = entries.find((entry) => entry.email === email);

    if (existing) {
      result = {
        subscriber: {
          id: null,
          email,
          created_at: existing.createdAt,
        },
        alreadySubscribed: true,
        pending: true,
      };

      return;
    }

    const createdAt = new Date().toISOString();

    entries.push({
      email,
      createdAt,
    });

    await writePendingSubscribers(entries);

    result = {
      subscriber: {
        id: null,
        email,
        created_at: createdAt,
      },
      alreadySubscribed: false,
      pending: true,
    };
  });

  return queueOperation.then(() => result);
}

async function flushPendingSubscribers() {
  const entries = await readPendingSubscribers();
  if (!entries.length) return;

  for (const entry of entries) {
    await pool.execute(
      "INSERT IGNORE INTO newsletter_subscribers (email) VALUES (?)",
      [entry.email],
    );
  }

  await writePendingSubscribers([]);
}