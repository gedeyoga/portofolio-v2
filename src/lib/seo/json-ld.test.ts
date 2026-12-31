import { describe, expect, it } from "vitest";

import { profile as profileFixture } from "@/content/profile";
import { profileSchema } from "@/lib/content/schema";
import { blogPostingJsonLd, personJsonLd, serializeJsonLd } from "./json-ld";

const profile = profileSchema.parse(profileFixture);

describe("serializeJsonLd", () => {
  it("meng-escape '<' agar tag script tidak bisa ditutup lebih awal", () => {
    const output = serializeJsonLd({ name: "</script><script>alert(1)</script>" });

    expect(output).not.toContain("</script>");
    expect(output).toContain("\\u003c");
  });
});

describe("personJsonLd", () => {
  it("memakai data profil dan URL absolut", () => {
    const jsonLd = personJsonLd(profile);

    expect(jsonLd).toMatchObject({
      "@type": "Person",
      name: profile.fullName,
      jobTitle: "Fullstack Developer",
      image: "http://localhost:3000/images/portrait-gede-yoga.webp",
    });
  });
});

describe("blogPostingJsonLd", () => {
  it("menyertakan dateModified dan jumlah kata asli", () => {
    const article = {
      ...profile.seo,
      slug: "contoh-artikel",
      title: "Contoh artikel",
      dek: "Sebuah dek",
      category: "engineering" as const,
      categoryLabel: "ENGINEERING",
      tags: ["Engineering"],
      publishedAt: "2026-01-01T00:00:00.000Z",
      updatedAt: "2026-01-02T00:00:00.000Z",
      format: "Essay",
      location: "Bali",
      hero: profile.portrait,
      heroFigure: "FIG. 01",
      heroNote: "",
      seo: profile.seo,
      body: [{ id: "p", type: "paragraph" as const, text: "Satu dua tiga empat lima" }],
      author: {
        name: profile.fullName,
        role: "Developer",
        bio: "Bio",
        email: profile.email,
        avatar: profile.portrait,
      },
      status: "published" as const,
      relatedSlugs: [],
    };

    const jsonLd = blogPostingJsonLd({ article, wordCount: 5, readingMinutes: 1 });

    expect(jsonLd).toMatchObject({
      "@type": "BlogPosting",
      dateModified: "2026-01-02T00:00:00.000Z",
      wordCount: 5,
      timeRequired: "PT1M",
    });
  });
});
