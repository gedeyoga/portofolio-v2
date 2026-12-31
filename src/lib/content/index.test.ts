import { describe, expect, it } from "vitest";

import {
  getAdjacent,
  getAdjacentArticle,
  getAdjacentProject,
  getArticle,
  getArticles,
  getProject,
  getProjects,
} from "./index";

describe("accessor", () => {
  it("mengurutkan project berdasarkan order", async () => {
    const projects = await getProjects();
    expect(projects.map((item) => item.slug)).toEqual([
      "balimmo",
      "konek-market",
      "nusa-collection",
    ]);
  });

  it("hanya mengembalikan artikel published, terurut terbaru", async () => {
    const articles = await getArticles();

    expect(articles.map((item) => item.slug)).not.toContain("notes-on-postgres-indexes");
    expect(articles.map((item) => item.publishedAt)).toEqual(
      [...articles.map((item) => item.publishedAt)].sort().reverse(),
    );
  });

  it("slug draft tidak bisa diakses langsung", async () => {
    expect(await getArticle("notes-on-postgres-indexes")).toBeNull();
    expect(await getProject("tidak-ada")).toBeNull();
  });

  it("next project wrap ke item pertama", async () => {
    const projects = await getProjects();
    const last = projects[projects.length - 1];
    expect(last).toBeDefined();
    if (!last) return;

    const next = await getAdjacentProject(last.slug);
    expect(next?.slug).toBe(projects[0]?.slug);
  });

  it("next article bertipe artikel dan tidak menunjuk diri sendiri", async () => {
    const articles = await getArticles();
    const first = articles[0];
    expect(first).toBeDefined();
    if (!first) return;

    const next = await getAdjacentArticle(first.slug);
    expect(next?.slug).not.toBe(first.slug);
    expect(next).not.toHaveProperty("body");
  });

  it("slug tidak dikenal tidak punya next", async () => {
    expect(await getAdjacent("project", "tidak-ada")).toBeNull();
  });
});
