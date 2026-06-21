import { z } from "zod";

const slugSchema = z
  .string()
  .trim()
  .min(3, "Slug minimal 3 karakter")
  .max(160, "Slug maksimal 160 karakter")
  .regex(/^[a-z0-9-]+$/, "Slug hanya boleh huruf kecil, angka, dan tanda -");

const statusSchema = z.enum(["draft", "published"]).default("draft");

const externalUrlSchema = z
  .string()
  .trim()
  .url("URL eksternal tidak valid")
  .or(z.literal(""))
  .optional()
  .nullable()
  .transform((value) => value || null);

const imagePathSchema = z
  .string()
  .trim()
  .min(1, "Gambar wajib diisi")
  .max(500, "Path gambar maksimal 500 karakter");

export const ideaSchema = z
  .object({
    slug: slugSchema,
    title: z.string().trim().min(5).max(220),
    summary: z.string().trim().min(10).max(1000),
    category: z.string().trim().min(2).max(80),
    status: statusSchema,
    image: imagePathSchema,
    externalUrl: externalUrlSchema,
  })
  .strict();

export const articleSchema = z
  .object({
    slug: slugSchema,
    title: z.string().trim().min(5).max(220),
    excerpt: z.string().trim().min(10).max(1000),
    body: z.string().trim().min(10).max(50000),
    category: z.string().trim().min(2).max(80),
    status: statusSchema,
    image: imagePathSchema,
    externalUrl: externalUrlSchema,
  })
  .strict();

export const newsletterSchema = z
  .object({
    email: z
      .string()
      .trim()
      .email("Format email tidak valid")
      .max(150, "Email maksimal 150 karakter")
      .transform((email) => email.toLowerCase()),
  })
  .strict();

export function validate(schema) {
  return (request, _response, next) => {
    const result = schema.safeParse(request.body ?? {});

    if (!result.success) {
      const error = new Error("Validation failed");
      error.status = 422;
      error.expose = true;
      error.details = {
        fields: result.error.flatten().fieldErrors,
        form: result.error.flatten().formErrors,
      };

      return next(error);
    }

    request.validatedBody = result.data;
    return next();
  };
}