import "server-only";

import { env } from "@/config/env";

import { createHttpSource } from "./http-source";
import { createMockSource } from "./mock-source";
import type { Article, ArticleSummary, Experience, Profile, Project, SiteConfig } from "./schema";

/** UI hanya melihat interface ini; asal data (mock/HTTP) diputus di factory. */
export interface ContentSource {
  getSite(): Promise<SiteConfig>;
  getProfile(): Promise<Profile>;
  getProjects(): Promise<Project[]>;
  getProjectBySlug(slug: string): Promise<Project | null>;
  getExperiences(): Promise<Experience[]>;
  getExperienceBySlug(slug: string): Promise<Experience | null>;
  /** List tidak pernah membawa `body` artikel. */
  getArticles(): Promise<ArticleSummary[]>;
  getArticleBySlug(slug: string): Promise<Article | null>;
}

/** Satu-satunya tempat yang memilih mock vs HTTP. */
export function createContentSource(): ContentSource {
  return env.CONTENT_SOURCE === "http" ? createHttpSource() : createMockSource();
}
