"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import { JournalCard } from "@/components/sections/journal-card";
import { Tag } from "@/components/ui/tag";
import type { ArticleCategory, ArticleSummary } from "@/lib/content/schema";
import { filterArticles } from "@/lib/utils/article-filter";

const categories: ReadonlyArray<ArticleCategory | "all"> = [
  "all",
  "engineering",
  "process",
  "tooling",
];

export type BlogToolsProps = { articles: readonly ArticleSummary[] };

export function BlogTools({ articles }: BlogToolsProps) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const [query, setQuery] = useState(params.get("q") ?? "");
  const [category, setCategory] = useState<ArticleCategory | "all">(
    (params.get("category") as ArticleCategory | null) ?? "all",
  );

  // Browser back/forward memancarkan popstate: ini event eksternal, bukan
  // penyelarasan state di dalam effect.
  useEffect(() => {
    function onPopState() {
      const current = new URLSearchParams(window.location.search);
      setQuery(current.get("q") ?? "");
      setCategory((current.get("category") as ArticleCategory | null) ?? "all");
    }

    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      const next = new URLSearchParams();
      if (query.trim()) next.set("q", query.trim());
      if (category !== "all") next.set("category", category);
      const search = next.toString();
      router.replace(search ? `${pathname}?${search}` : pathname, { scroll: false });
    }, 150);

    return () => clearTimeout(timer);
  }, [query, category, pathname, router]);

  const results = filterArticles(articles, { query, category });

  function clear() {
    setQuery("");
    setCategory("all");
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-3xs">
          <label htmlFor="blog-search" className="text-label text-subtle">
            SEARCH
          </label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try “calendar”, “Laravel”, “Postgres”"
            aria-describedby="blog-search-hint"
            className="text-ui w-full border-b border-line-default bg-transparent py-sm text-fg-default placeholder:text-subtle focus:border-accent"
          />
          <p id="blog-search-hint" className="text-caption text-subtle">
            {results.length} ARTICLES
          </p>
        </div>

        <div className="flex flex-wrap gap-xs">
          {categories.map((item) => (
            <Tag
              key={item}
              as="button"
              selected={category === item}
              onClick={() => setCategory(item)}
            >
              {item.toUpperCase()}
            </Tag>
          ))}
        </div>
      </div>

      {results.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {results.map((article) => (
            <JournalCard key={article.slug} article={article} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-start gap-5 border-t border-line-default py-8">
          <p className="text-card-title text-fg-default">
            {query.trim() ? `No notes match “${query.trim()}”.` : "No notes in this category."}
          </p>
          <button
            type="button"
            onClick={clear}
            className="text-ui min-h-(--target-touch) text-accent underline-offset-4 hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
