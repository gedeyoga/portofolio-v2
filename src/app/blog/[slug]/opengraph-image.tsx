import { ImageResponse } from "next/og";

import { getArticle, getArticles } from "@/lib/content";
import { formatDate } from "@/lib/utils/format-date";

export const alt = "Article — Gede Yoga";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((article) => ({ slug: article.slug }));
}

export default async function Image({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  const title = article?.title ?? "Notes";

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 80,
        background: "#f2f2ef",
        color: "#111214",
      }}
    >
      <div style={{ display: "flex", fontSize: 30, fontFamily: "monospace", color: "#1d3a8f" }}>
        {article?.categoryLabel ?? "JOURNAL"}
      </div>
      <div style={{ display: "flex", fontSize: 82, lineHeight: 1.05, maxWidth: 980 }}>{title}</div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 28,
          fontFamily: "monospace",
        }}
      >
        <span>{article ? formatDate(article.publishedAt, "long") : "GEDE YOGA"}</span>
        <span>GEDE YOGA ©</span>
      </div>
    </div>,
    size,
  );
}
