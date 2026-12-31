import Image from "next/image";
import Link from "next/link";

import { routes } from "@/config/routes";
import type { ArticleSummary } from "@/lib/content/schema";
import { formatDate } from "@/lib/utils/format-date";

export function JournalCard({ article }: { article: ArticleSummary }) {
  return (
    <Link
      href={routes.article(article.slug)}
      className="motion-hover-line group flex flex-col border border-line-default"
    >
      <div className="relative aspect-[5/3] w-full overflow-hidden bg-raised">
        <Image
          src={article.hero.src}
          alt={article.hero.alt}
          width={article.hero.width}
          height={article.hero.height}
          sizes="(min-width: 1024px) 432px, 100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-sm p-5">
        <span className="text-label-sm text-accent">{article.categoryLabel}</span>
        <h3 className="motion-title text-card-title text-fg-default">{article.title}</h3>
        <p className="text-caption text-muted">{article.dek}</p>

        <div className="mt-auto border-t border-line-default pt-sm">
          <div className="text-label-sm flex items-center justify-between gap-sm text-subtle">
            <time dateTime={article.publishedAt}>{formatDate(article.publishedAt, "short")}</time>
            <span>{article.readingMinutes ?? 1} MIN READ</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
