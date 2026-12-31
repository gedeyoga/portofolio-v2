import "server-only";

import type { Article, Profile, Project } from "@/lib/content/schema";
import { absoluteUrl } from "@/lib/utils/absolute-url";

export type JsonLd = Record<string, unknown>;

/**
 * JSON-LD dirender mentah di <script>. "<" wajib di-escape agar payload tidak
 * bisa menutup tag lebih awal.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

const PERSON_ID = `${absoluteUrl()}/#person`;
const WEBSITE_ID = `${absoluteUrl()}/#website`;

export function personJsonLd(profile: Profile): JsonLd {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.fullName,
    jobTitle: "Fullstack Developer",
    url: absoluteUrl(),
    image: absoluteUrl(profile.portrait.src),
    email: `mailto:${profile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bali",
      addressCountry: "ID",
    },
    sameAs: profile.socials.filter((item) => item.external).map((item) => item.href),
    knowsAbout: ["Next.js", "TypeScript", "Laravel", "PostgreSQL", "Design systems"],
  };
}

export function websiteJsonLd(input: { name: string; locale: string }): JsonLd {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absoluteUrl(),
    name: input.name,
    inLanguage: input.locale,
    publisher: { "@id": PERSON_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: absoluteUrl("/blog?q={search_term_string}"),
      "query-input": "required name=search_term_string",
    },
  };
}

export function rootGraphJsonLd(input: {
  profile: Profile;
  siteName: string;
  locale: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personJsonLd(input.profile),
      websiteJsonLd({ name: input.siteName, locale: input.locale }),
    ],
  };
}

export function breadcrumbJsonLd(items: ReadonlyArray<{ name: string; path: string }>): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function blogPostingJsonLd(input: {
  article: Article;
  wordCount: number;
  readingMinutes: number;
}): JsonLd {
  const { article, wordCount, readingMinutes } = input;

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/blog/${article.slug}`),
    },
    headline: article.title,
    description: article.seo.description,
    image: [absoluteUrl(`/blog/${article.slug}/opengraph-image`)],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: { "@type": "Person", "@id": PERSON_ID },
    publisher: {
      "@type": "Organization",
      name: "Gede Yoga",
      logo: { "@type": "ImageObject", url: absoluteUrl("/icon.png") },
    },
    articleSection: article.categoryLabel,
    keywords: article.tags,
    inLanguage: "en",
    wordCount,
    timeRequired: `PT${readingMinutes}M`,
  };
}

export function creativeWorkJsonLd(project: Project): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.dek,
    url: absoluteUrl(`/work/${project.slug}`),
    image: absoluteUrl(`/work/${project.slug}/opengraph-image`),
    creator: { "@type": "Person", "@id": PERSON_ID },
    dateCreated: `${project.year}-01-01`,
    keywords: project.category.split(" · "),
    inLanguage: "en",
  };
}

export function profilePageJsonLd(profile: Profile): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: { "@id": PERSON_ID },
    name: profile.about.title,
    description: profile.seo.description,
  };
}
