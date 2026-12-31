import type { MetadataRoute } from "next";

import { getArticles, getExperiences, getProjects } from "@/lib/content";
import { absoluteUrl } from "@/lib/utils/absolute-url";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, experiences, articles] = await Promise.all([
    getProjects(),
    getExperiences(),
    getArticles(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/blog"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
  ];

  return [
    ...staticRoutes,
    ...projects
      .filter((project) => !project.seo.noindex)
      .map((project) => ({
        url: absoluteUrl(`/work/${project.slug}`),
        lastModified: project.updatedAt,
        changeFrequency: "yearly" as const,
        priority: 0.7,
      })),
    ...experiences
      .filter((experience) => !experience.seo.noindex)
      .map((experience) => ({
        url: absoluteUrl(`/experience/${experience.slug}`),
        lastModified: experience.updatedAt,
        changeFrequency: "yearly" as const,
        priority: 0.6,
      })),
    ...articles
      .filter((article) => !article.seo.noindex)
      .map((article) => ({
        url: absoluteUrl(`/blog/${article.slug}`),
        lastModified: article.updatedAt,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
  ];
}
