import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/ui/container";
import { Figure } from "@/components/ui/figure";
import { MetaList } from "@/components/ui/meta-list";
import { Section } from "@/components/ui/section";
import { JsonLd } from "@/components/seo/json-ld";
import { NextUp } from "@/components/sections/next-up";
import { AuthorCard } from "@/features/journal/components/author-card";
import { ArticleBody } from "@/features/journal/components/article-body";
import { SiteTail } from "@/features/profile/components/site-tail";
import { getAdjacentArticle, getArticle, getArticles } from "@/lib/content";
import type { MetaItem } from "@/lib/content/schema";
import { blogPostingJsonLd, breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { formatDate } from "@/lib/utils/format-date";
import { countWords, readingTime } from "@/lib/utils/reading-time";
import { routes } from "@/config/routes";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 300;

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);

  if (!article) return { title: "Not found", robots: { index: false, follow: false } };

  return pageMetadata({
    title: article.title,
    description: article.seo.description,
    path: `/blog/${article.slug}`,
    image: `/blog/${article.slug}/opengraph-image`,
    type: "article",
    noindex: article.seo.noindex,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const [next, articles] = await Promise.all([getAdjacentArticle(slug), getArticles()]);
  const minutes = article.readingMinutes ?? readingTime(article.body);
  const words = countWords(article.body);
  const label = `ARTICLE — ${String(articles.findIndex((item) => item.slug === slug) + 1).padStart(2, "0")}`;

  const meta: MetaItem[] = [
    { label: "PUBLISHED", value: formatDate(article.publishedAt) },
    { label: "READING", value: `${minutes} minutes` },
    { label: "TAGS", value: article.tags.join(", ") },
    { label: "FORMAT", value: article.format },
    { label: "LOCATION", value: article.location },
  ];

  return (
    <>
      <Section spacing="hero" as="div">
        <Container className="flex flex-col gap-8">
          <header className="flex flex-col gap-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <span className="text-label text-accent">{label}</span>
              <span className="text-label text-subtle">
                {article.categoryLabel} · {minutes} MIN READ
              </span>
              <span className="text-label text-subtle">
                {article.format} · {new Date(article.publishedAt).getUTCFullYear()}
              </span>
            </div>
            <h1 className="text-article-title text-fg-default">{article.title}</h1>
            <p className="text-lead max-w-prose text-muted">{article.dek}</p>
            <MetaList items={meta} />
          </header>
        </Container>
      </Section>

      <Section spacing="compact" as="div">
        <Container>
          <Figure
            image={article.hero}
            ratio="wide"
            priority
            figure={article.heroFigure}
            note={article.heroNote}
            sizes="100vw"
          />
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <ArticleBody blocks={article.body} />
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <AuthorCard author={article.author} />
        </Container>
      </Section>

      {next && (
        <Section spacing="default" as="div">
          <Container>
            <NextUp label="NEXT ARTICLE" title={next.title} href={routes.article(next.slug)} />
          </Container>
        </Section>
      )}

      <JsonLd data={blogPostingJsonLd({ article, wordCount: words, readingMinutes: minutes })} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Journal", path: "/blog" },
          { name: article.title, path: `/blog/${article.slug}` },
        ])}
      />
      <SiteTail />
    </>
  );
}
