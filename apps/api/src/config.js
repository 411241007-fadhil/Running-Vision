import "dotenv/config";
import { z } from "zod";

const envSchema = z
  .object({
    NODE_ENV: z
      .enum(["development", "test", "production"])
      .default("development"),

    API_PORT: z.coerce
      .number()
      .int()
      .positive()
      .default(4000),

    WEB_ORIGIN: z
      .string()
      .trim()
      .default("http://localhost:3000"),

    ADMIN_API_KEY: z
      .string()
      .trim()
      .default("development-only-key"),

    DB_HOST: z
      .string()
      .trim()
      .default("127.0.0.1"),

    DB_PORT: z.coerce
      .number()
      .int()
      .positive()
      .default(3300),

    DB_USER: z
      .string()
      .trim()
      .default("root"),

    DB_PASSWORD: z
      .string()
      .default(""),

    DB_NAME: z
      .string()
      .trim()
      .default("running_vision"),

    DB_CONNECTION_LIMIT: z.coerce
      .number()
      .int()
      .min(1)
      .max(50)
      .default(10),

    YOUTUBE_API_KEY: z
      .string()
      .trim()
      .default(""),

    YOUTUBE_CACHE_TTL_SECONDS: z.coerce
      .number()
      .int()
      .min(60)
      .max(86400)
      .default(900),
  })
  .superRefine((env, ctx) => {
    if (env.NODE_ENV !== "production") return;

    if (!env.DB_HOST) {
      ctx.addIssue({
        code: "custom",
        path: ["DB_HOST"],
        message: "DB_HOST wajib diisi saat production.",
      });
    }

    if (!env.DB_USER) {
      ctx.addIssue({
        code: "custom",
        path: ["DB_USER"],
        message: "DB_USER wajib diisi saat production.",
      });
    }

    if (!env.DB_NAME) {
      ctx.addIssue({
        code: "custom",
        path: ["DB_NAME"],
        message: "DB_NAME wajib diisi saat production.",
      });
    }

    if (!env.DB_PASSWORD) {
      ctx.addIssue({
        code: "custom",
        path: ["DB_PASSWORD"],
        message: "DB_PASSWORD wajib diisi saat production.",
      });
    }

    if (
      !env.ADMIN_API_KEY ||
      env.ADMIN_API_KEY === "development-only-key" ||
      env.ADMIN_API_KEY.length < 12
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["ADMIN_API_KEY"],
        message:
          "ADMIN_API_KEY wajib diganti saat production dan minimal 12 karakter.",
      });
    }
  });

export const config = envSchema.parse(process.env);

export const allowedOrigins = config.WEB_ORIGIN.split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);