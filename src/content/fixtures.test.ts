import { describe, expect, it } from "vitest";

import { articles } from "@/content/articles";
import { experiences } from "@/content/experiences";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import {
  articleSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  seoSchema,
  siteConfigSchema,
  type Image,
} from "@/lib/content/schema";

describe("fixtures", () => {
  it("semua sesuai kontrak Zod", () => {
    expect(() => projects.forEach((item) => projectSchema.parse(item))).not.toThrow();
    expect(() => experiences.forEach((item) => experienceSchema.parse(item))).not.toThrow();
    expect(() => articles.forEach((item) => articleSchema.parse(item))).not.toThrow();
    expect(() => profileSchema.parse(profile)).not.toThrow();
    expect(() => siteConfigSchema.parse(site)).not.toThrow();
  });

  it("slug unik di tiap koleksi", () => {
    for (const collection of [projects, experiences, articles]) {
      const slugs = collection.map((item) => item.slug);
      expect(new Set(slugs).size).toBe(slugs.length);
    }
  });

  it("seo description berada di rentang 50–160 karakter", () => {
    const all = [...projects, ...experiences, ...articles, profile];

    for (const item of all) {
      expect(() => seoSchema.parse(item.seo)).not.toThrow();
    }
  });

  it("gambar punya alt, width, dan height", () => {
    const images: Image[] = [
      profile.portrait,
      site.defaultOgImage,
      ...projects.flatMap((project) => [
        project.cover,
        ...(project.gallery ?? []).map((item) => item.image),
      ]),
      ...experiences.flatMap((experience) => (experience.gallery ?? []).map((item) => item.image)),
      ...articles.map((article) => article.hero),
    ];

    for (const image of images) {
      expect(image.alt.length).toBeGreaterThan(0);
      expect(image.width).toBeGreaterThan(0);
      expect(image.height).toBeGreaterThan(0);
    }
  });
});
