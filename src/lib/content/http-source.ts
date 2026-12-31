import "server-only";

import { z } from "zod";

import { env } from "@/config/env";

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
import type { ContentSource } from "./source";

export class ContentFetchError extends Error {
  constructor(
    readonly status: number,
    readonly body: string,
  ) {
    super(`Content API responded with ${status}: ${body.slice(0, 300)}`);
    this.name = "ContentFetchError";
  }
}

const REVALIDATE_SHORT = 300;
const REVALIDATE_LONG = 3600;
const TIMEOUT_MS = 8000;

const envelope = <T extends z.ZodTypeAny>(data: T) => z.object({ data });
const articleSummarySchema = articleSchema.omit({ body: true });

type FetchOptions = { revalidate: number; tags: string[]; allow404?: boolean };

async function fetchJson<T>(
  path: string,
  schema: z.ZodType<T>,
  { revalidate, tags, allow404 = false }: FetchOptions,
): Promise<T | null> {
  const base = env.CONTENT_API_URL;

  if (!base) {
    throw new ContentFetchError(0, "CONTENT_API_URL is required when CONTENT_SOURCE=http");
  }

  const response = await fetch(`${base}${path}`, {
    headers: {
      Accept: "application/json",
      ...(env.CONTENT_API_TOKEN ? { Authorization: `Bearer ${env.CONTENT_API_TOKEN}` } : {}),
    },
    signal: AbortSignal.timeout(TIMEOUT_MS),
    next: { revalidate, tags },
  });

  if (response.status === 404 && allow404) return null;
  if (!response.ok) {
    throw new ContentFetchError(response.status, await response.text());
  }

  const json: unknown = await response.json();
  return schema.parse(json);
}

function requireData<T>(value: T | null, resource: string): T {
  if (value === null) {
    throw new ContentFetchError(0, `Content API returned a missing ${resource}`);
  }
  return value;
}

/** Transport HTTP + runtime validation. UI tidak pernah menyentuh file ini. */
export function createHttpSource(): ContentSource {
  return {
    getSite: async (): Promise<SiteConfig> => {
      const result = await fetchJson("/v1/site", envelope(siteConfigSchema), {
        revalidate: REVALIDATE_LONG,
        tags: ["site"],
      });
      return requireData(result, "site config").data;
    },

    getProfile: async (): Promise<Profile> => {
      const result = await fetchJson("/v1/profile", envelope(profileSchema), {
        revalidate: REVALIDATE_LONG,
        tags: ["profile"],
      });
      return requireData(result, "profile").data;
    },

    getProjects: async (): Promise<Project[]> => {
      const result = await fetchJson("/v1/projects", envelope(z.array(projectSchema)), {
        revalidate: REVALIDATE_SHORT,
        tags: ["projects"],
      });
      return requireData(result, "projects").data;
    },

    getProjectBySlug: async (slug): Promise<Project | null> =>
      (
        await fetchJson(`/v1/projects/${slug}`, envelope(projectSchema.nullable()), {
          revalidate: REVALIDATE_SHORT,
          tags: ["projects", `project:${slug}`],
          allow404: true,
        })
      )?.data ?? null,

    getExperiences: async (): Promise<Experience[]> => {
      const result = await fetchJson("/v1/experiences", envelope(z.array(experienceSchema)), {
        revalidate: REVALIDATE_SHORT,
        tags: ["experiences"],
      });
      return requireData(result, "experiences").data;
    },

    getExperienceBySlug: async (slug): Promise<Experience | null> =>
      (
        await fetchJson(`/v1/experiences/${slug}`, envelope(experienceSchema.nullable()), {
          revalidate: REVALIDATE_SHORT,
          tags: ["experiences", `experience:${slug}`],
          allow404: true,
        })
      )?.data ?? null,

    getArticles: async (): Promise<ArticleSummary[]> => {
      const result = await fetchJson("/v1/articles", envelope(z.array(articleSummarySchema)), {
        revalidate: REVALIDATE_SHORT,
        tags: ["articles"],
      });
      return requireData(result, "articles").data;
    },

    getArticleBySlug: async (slug): Promise<Article | null> =>
      (
        await fetchJson(`/v1/articles/${slug}`, envelope(articleSchema.nullable()), {
          revalidate: REVALIDATE_SHORT,
          tags: ["articles", `article:${slug}`],
          allow404: true,
        })
      )?.data ?? null,
  };
}
