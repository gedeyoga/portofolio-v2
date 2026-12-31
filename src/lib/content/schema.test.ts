import { describe, expect, it } from "vitest";

import { imageSchema, seoSchema, slugSchema } from "./schema";

describe("schema", () => {
  it("slug hanya lowercase-kebab-case", () => {
    expect(slugSchema.safeParse("nusa-collection").success).toBe(true);
    expect(slugSchema.safeParse("Nusa Collection").success).toBe(false);
    expect(slugSchema.safeParse("nusa_collection").success).toBe(false);
  });

  it("description SEO maksimal 160 karakter", () => {
    const base = { title: "Judul", description: "a".repeat(50), noindex: false };
    expect(seoSchema.safeParse(base).success).toBe(true);
    expect(seoSchema.safeParse({ ...base, description: "a".repeat(161) }).success).toBe(false);
  });

  it("alt gambar tidak boleh kosong", () => {
    const base = { src: "/images/a.webp", alt: "Deskripsi", width: 100, height: 100 };
    expect(imageSchema.safeParse(base).success).toBe(true);
    expect(imageSchema.safeParse({ ...base, alt: "" }).success).toBe(false);
  });
});
