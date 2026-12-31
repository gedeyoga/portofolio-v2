import "server-only";

import { env } from "@/config/env";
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
  siteConfigSchema,
  type Article,
  type ArticleSummary,
  type Experience,
  type Profile,
  type Project,
  type SiteConfig,
} from "./schema";
import { readingTime } from "@/lib/utils/reading-time";

import type { ContentSource } from "./source";

function stripBody(article: Article): ArticleSummary {
  const { body, ...summary } = article;
  return { ...summary, readingMinutes: article.readingMinutes ?? readingTime(body) };
}

/** Fixtures divalidasi Zod saat dibaca, bukan dipercaya begitu saja. */
export function createMockSource(): ContentSource {
  return {
    getSite: async (): Promise<SiteConfig> =>
      siteConfigSchema.parse({ ...site, url: env.NEXT_PUBLIC_SITE_URL }),
    getProfile: async (): Promise<Profile> => profileSchema.parse(profile),
    getProjects: async (): Promise<Project[]> => projects.map((item) => projectSchema.parse(item)),
    getProjectBySlug: async (slug) => {
      const found = projects.find((item) => item.slug === slug);
      return found ? projectSchema.parse(found) : null;
    },
    getExperiences: async (): Promise<Experience[]> =>
      experiences.map((item) => experienceSchema.parse(item)),
    getExperienceBySlug: async (slug) => {
      const found = experiences.find((item) => item.slug === slug);
      return found ? experienceSchema.parse(found) : null;
    },
    getArticles: async (): Promise<ArticleSummary[]> =>
      articles.map((item) => stripBody(articleSchema.parse(item))),
    getArticleBySlug: async (slug) => {
      const found = articles.find((item) => item.slug === slug);
      return found ? articleSchema.parse(found) : null;
    },
  };
}
