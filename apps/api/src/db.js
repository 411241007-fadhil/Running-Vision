import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mysql from "mysql2/promise";
import { config } from "./config.js";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const databaseDirectory = path.resolve(currentDirectory, "../../../database");

const sslConfig =
  config.NODE_ENV === "production"
    ? { rejectUnauthorized: true }
    : undefined;

const poolConfig = {
  host: config.DB_HOST,
  port: config.DB_PORT,
  user: config.DB_USER,
  password: config.DB_PASSWORD,
  database: config.DB_NAME,
  connectionLimit: config.DB_CONNECTION_LIMIT,
  waitForConnections: true,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
  charset: "utf8mb4",
  ssl: sslConfig,
};

export const pool = mysql.createPool(poolConfig);

let lastHealthCheck = {
  checkedAt: 0,
  connected: false,
};

export async function checkDatabase() {
  const now = Date.now();

  if (now - lastHealthCheck.checkedAt < 5000) {
    return lastHealthCheck.connected;
  }

  try {
    await pool.query("SELECT 1");
    lastHealthCheck = {
      checkedAt: now,
      connected: true,
    };
    return true;
  } catch (error) {
    if (lastHealthCheck.connected) {
      // Hanya log saat status berubah dari connected -> disconnected,
      // supaya log tidak dibanjiri pesan yang sama setiap health check.
      console.error("Database health check failed:", error.message);
    }
    lastHealthCheck = {
      checkedAt: now,
      connected: false,
    };
    return false;
  }
}

function getSqlFilePath(filename) {
  const allowedFiles = new Set(["schema.sql", "seed.sql"]);

  if (!allowedFiles.has(filename)) {
    throw new Error(`Invalid SQL file: ${filename}`);
  }

  return path.join(databaseDirectory, filename);
}

async function runSqlFile(filename) {
  const sqlPath = getSqlFilePath(filename);
  const sql = await fs.readFile(sqlPath, "utf8");

  const connection = await mysql.createConnection({
    ...poolConfig,
    multipleStatements: true,
  });

  try {
    await connection.query(sql);
  } finally {
    await connection.end();
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const command = process.argv[2];

  const filenameMap = {
    schema: "schema.sql",
    seed: "seed.sql",
  };

  const filename = filenameMap[command] ?? "schema.sql";

  runSqlFile(filename)
    .then(() => {
      console.log(`${filename} applied successfully.`);
    })
    .catch((error) => {
      console.error(`Failed to apply ${filename}:`, error.message);
      process.exitCode = 1;
    });
}