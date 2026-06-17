import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import pinoHttp from "pino-http";
import { allowedOrigins, config } from "./config.js";
import { checkDatabase, pool } from "./db.js";
import { createApiRouter } from "./routes.js";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(pinoHttp());
  app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
  app.use(cors({ origin: allowedOrigins, credentials: false }));
  app.use(
    rateLimit({
      windowMs: 15 * 60 * 1000,
      limit: 300,
      standardHeaders: "draft-8",
    }),
  );
  app.use(express.json({ limit: "256kb" }));
  app.use(express.urlencoded({ extended: false, limit: "64kb" }));
  app.use("/api/v1", createApiRouter());
  app.use((request, _response, next) => {
    const error = new Error(
      `Route not found: ${request.method} ${request.originalUrl}`,
    );
    error.status = 404;
    error.expose = true;
    next(error);
  });
  app.use((error, request, response, _next) => {
    const status = error.status ?? 500;
    request.log?.error({ error, status }, error.message);
    response.status(status).json({
      error: {
        message:
          status >= 500 && !error.expose
            ? "Internal server error"
            : error.message,
        details: error.details ?? undefined,
        requestId: request.id,
      },
    });
  });
  return app;
}

const app = createApp();
const databaseConnected = await checkDatabase();

const server = app.listen(config.API_PORT, () => {
  console.log(
    `Running Vision API listening on http://localhost:${config.API_PORT} ` +
    `(database: ${databaseConnected ? "connected" : "fallback data"})`
  );
});

async function shutdown(signal) {
  console.log(`${signal} received. Closing Running Vision API.`);
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
