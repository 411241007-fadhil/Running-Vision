import { randomBytes, createHmac, timingSafeEqual } from "node:crypto";
import { Router } from "express";
import rateLimit from "express-rate-limit";
import { config } from "./config.js";
import { checkDatabase } from "./db.js";
import {
  createResource,
  createSubscriber,
  deleteResource,
  getBySlug,
  getHomeContent,
  listResource,
  updateResource,
} from "./repository.js";
import {
  articleSchema,
  ideaSchema,
  newsletterSchema,
  validate,
} from "./validation.js";
import {
  getYouTubeVideos,
  isYouTubeConfigured,
} from "./youtube.js";

const endpoints = [
  "GET /api/v1",
  "GET /api/v1/health",
  "GET /api/v1/content/home",
  "GET /api/v1/ideas",
  "GET /api/v1/ideas/:slug",
  "GET /api/v1/articles",
  "GET /api/v1/articles/:slug",
  "GET /api/v1/music",
  "GET /api/v1/videos",
  "POST /api/v1/newsletter",
];

function asyncHandler(handler) {
  return (request, response, next) => {
    Promise.resolve(handler(request, response, next)).catch(next);
  };
}

function createHttpError(message, status = 500) {
  const error = new Error(message);
  error.status = status;
  error.expose = status < 500;
  return error;
}

// Kunci HMAC sekali pakai per proses (bukan untuk enkripsi data, hanya
// untuk menyamakan panjang digest sebelum dibandingkan secara constant-time).
const hmacKey = randomBytes(32);

function safeCompare(a, b) {
  // Membandingkan hash HMAC (panjang tetap 32 byte) bukan string aslinya,
  // jadi perbedaan panjang input tidak ikut "kebocoran" lewat early-return
  // seperti pada perbandingan Buffer biasa.
  const hashA = createHmac("sha256", hmacKey).update(a).digest();
  const hashB = createHmac("sha256", hmacKey).update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

function requireAdmin(request, _response, next) {
  if (!config.ADMIN_API_KEY) {
    return next(createHttpError("Admin API key is not configured", 500));
  }

  const provided = request.get("x-api-key") ?? "";
  const expected = config.ADMIN_API_KEY;

  if (!safeCompare(provided, expected)) {
    return next(createHttpError("Unauthorized", 401));
  }

  return next();
}

function sendNotFound(response, message = "Content not found") {
  return response.status(404).json({
    error: { message },
  });
}

const newsletterLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  message: {
    error: {
      message: "Terlalu banyak percobaan subscribe, coba lagi nanti.",
    },
  },
});

function createResourceRoutes(router, resource, schema) {
  router.get(
    `/${resource}`,
    asyncHandler(async (_request, response) => {
      response.json({
        data: await listResource(resource),
      });
    }),
  );

  router.get(
    `/${resource}/:slug`,
    asyncHandler(async (request, response) => {
      const item = await getBySlug(resource, request.params.slug);

      if (!item) {
        return sendNotFound(response);
      }

      return response.json({ data: item });
    }),
  );

  router.post(
    `/${resource}`,
    requireAdmin,
    validate(schema),
    asyncHandler(async (request, response) => {
      const item = await createResource(resource, request.validatedBody);

      response.status(201).json({
        data: item,
      });
    }),
  );

  router.put(
    `/${resource}/:slug`,
    requireAdmin,
    validate(schema),
    asyncHandler(async (request, response) => {
      const item = await updateResource(
        resource,
        request.params.slug,
        request.validatedBody,
      );

      if (!item) {
        return sendNotFound(response);
      }

      return response.json({ data: item });
    }),
  );

  router.delete(
    `/${resource}/:slug`,
    requireAdmin,
    asyncHandler(async (request, response) => {
      const deleted = await deleteResource(resource, request.params.slug);

      if (!deleted) {
        return sendNotFound(response);
      }

      return response.status(204).end();
    }),
  );
}

export function createApiRouter() {
  const router = Router();

  router.get("/", (_request, response) => {
    response.json({
      status: "ok",
      service: "running-vision-api",
      version: "1.2.0",
      endpoints,
    });
  });

  router.get(
    "/health",
    asyncHandler(async (_request, response) => {
      const database = await checkDatabase();

      response.json({
        status: database ? "ok" : "degraded",
        service: "running-vision-api",
        environment: config.NODE_ENV,
        dependencies: {
          database: database ? "connected" : "unavailable",
          youtube: isYouTubeConfigured() ? "configured" : "fallback",
        },
      });
    }),
  );

  router.get(
    "/content/home",
    asyncHandler(async (_request, response) => {
      response.json({
        data: await getHomeContent(),
      });
    }),
  );

  createResourceRoutes(router, "ideas", ideaSchema);
  createResourceRoutes(router, "articles", articleSchema);

  router.get(
    "/music",
    asyncHandler(async (_request, response) => {
      response.json({
        data: await listResource("music"),
      });
    }),
  );

  router.get(
    "/videos",
    asyncHandler(async (request, response) => {
      const storedVideos = await listResource("videos");
      const logger = request.log ?? console;
      const result = await getYouTubeVideos(storedVideos, logger);

      response.json({
        data: result.items,
        meta: {
          source: result.source,
          cached: result.cached,
        },
      });
    }),
  );

  router.post(
    "/newsletter",
    newsletterLimiter,
    validate(newsletterSchema),
    asyncHandler(async (request, response) => {
      const result = await createSubscriber(request.validatedBody.email);

      response
        .status(result.pending ? 202 : result.alreadySubscribed ? 200 : 201)
        .json({
          message: result.pending
            ? result.alreadySubscribed
              ? "Email sudah diterima dan menunggu sinkronisasi"
              : "Subscription received"
            : result.alreadySubscribed
              ? "Email sudah terdaftar"
              : "Subscription successful",
          data: {
            id: result.subscriber.id,
            email: result.subscriber.email,
            createdAt: result.subscriber.created_at,
            alreadySubscribed: result.alreadySubscribed,
            pending: result.pending,
          },
        });
    }),
  );

  return router;
}