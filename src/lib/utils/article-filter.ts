import type { ArticleCategory } from "@/lib/content/schema";

export type ArticleSummaryLike = {
  title: string;
  dek: string;
  tags: readonly string[];
  category: ArticleCategory;
};

export type ArticleFilterValue = {
  query?: string;
  category?: ArticleCategory | "all";
};

/** Filter client-side: title, dek, tags; case-insensitive. */
export function filterArticles<T extends ArticleSummaryLike>(
  articles: readonly T[],
  { query = "", category = "all" }: ArticleFilterValue,
): T[] {
  const needle = query.trim().toLowerCase();

  return articles.filter((article) => {
    if (category !== "all" && article.category !== category) return false;
    if (!needle) return true;

    return [article.title, article.dek, ...article.tags].some((value) =>
      value.toLowerCase().includes(needle),
    );
  });
}
