import "server-only";

import { cache } from "react";

import type { ArticleSummary, Project } from "./schema";
import { createContentSource } from "./source";

const source = createContentSource();

const published = <T extends { status: "draft" | "published" }>(items: T[]): T[] =>
  items.filter((item) => item.status === "published");

/** Satu-satunya pintu masuk data. Draft difilter dan diurutkan di sini. */
export const getSite = cache(() => source.getSite());
export const getProfile = cache(() => source.getProfile());

export const getProjects = cache(async () =>
  published(await source.getProjects()).sort((a, b) => a.order - b.order),
);

export const getProject = cache(async (slug: string) => {
  const project = await source.getProjectBySlug(slug);
  return project?.status === "published" ? project : null;
});

export const getExperiences = cache(async () =>
  published(await source.getExperiences()).sort((a, b) => a.order - b.order),
);

export const getExperience = cache(async (slug: string) => {
  const experience = await source.getExperienceBySlug(slug);
  return experience?.status === "published" ? experience : null;
});

export const getArticles = cache(async () =>
  published(await source.getArticles()).sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  ),
);

export const getArticle = cache(async (slug: string) => {
  const article = await source.getArticleBySlug(slug);
  return article?.status === "published" ? article : null;
});

/** Wrap ke item pertama. Null bila koleksi < 2 agar tidak menunjuk diri sendiri. */
export const getAdjacent = cache(async (kind: "project" | "article", slug: string) => {
  const items = kind === "project" ? await getProjects() : await getArticles();
  if (items.length < 2) return null;

  const index = items.findIndex((item) => item.slug === slug);
  return index === -1 ? null : items[(index + 1) % items.length];
});

export const getAdjacentProject = cache(async (slug: string): Promise<Project | null> => {
  const item = (await getAdjacent("project", slug)) ?? null;
  return item && "client" in item ? item : null;
});

export const getAdjacentArticle = cache(async (slug: string): Promise<ArticleSummary | null> => {
  const item = (await getAdjacent("article", slug)) ?? null;
  return item && "client" in item ? null : item;
});
