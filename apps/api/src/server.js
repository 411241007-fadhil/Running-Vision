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

  // Wajib saat di belakang reverse proxy / load balancer (Nginx, Vercel,
  // Render, dsb). Tanpa ini, express-rate-limit akan salah membaca IP
  // client (semua request akan dianggap dari satu IP yang sama: IP proxy),
  // dan di express-rate-limit v7+ ini bisa memicu error ERR_ERL_*.
  app.set("trust proxy", 1);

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

// Tanpa ini, error async yang tidak ter-handle (mis. promise yang lupa
// di-catch di luar request handler) bisa membuat proses Node mati tanpa
// jejak log yang jelas, atau berjalan dalam state yang tidak terduga.
process.on("unhandledRejection", (reason) => {
  console.error("Unhandled promise rejection:", reason);
});

process.on("uncaughtException", (error) => {
  console.error("Uncaught exception:", error);
  shutdown("uncaughtException");
});