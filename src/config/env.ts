import { z } from "zod";

/**
 * Validasi env saat server start. Hanya file di config/ yang boleh membaca process.env.
 * Rahasia tidak boleh berawalan NEXT_PUBLIC_.
 */
const envSchema = z
  .object({
    NEXT_PUBLIC_SITE_URL: z
      .string()
      .url()
      .default("http://localhost:3000")
      .transform((value) => value.replace(/\/$/, "")),
    CONTENT_SOURCE: z.enum(["mock", "http"]).default("mock"),
    CONTENT_API_URL: z.string().url().optional(),
    CONTENT_API_TOKEN: z.string().min(1).optional(),
    REVALIDATE_SECRET: z.string().min(1).optional(),
  })
  .superRefine((value, ctx) => {
    if (value.CONTENT_SOURCE === "http" && !value.CONTENT_API_URL) {
      ctx.addIssue({
        code: "custom",
        message: "CONTENT_API_URL wajib diisi saat CONTENT_SOURCE=http",
        path: ["CONTENT_API_URL"],
      });
    }
  });

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  CONTENT_SOURCE: process.env.CONTENT_SOURCE,
  CONTENT_API_URL: process.env.CONTENT_API_URL,
  CONTENT_API_TOKEN: process.env.CONTENT_API_TOKEN,
  REVALIDATE_SECRET: process.env.REVALIDATE_SECRET,
});

if (!parsed.success) {
  const details = parsed.error.issues
    .map((issue) => `- ${issue.path.join(".") || "env"}: ${issue.message}`)
    .join("\n");
  throw new Error(`Invalid environment variables:\n${details}`);
}

export const env = parsed.data;
