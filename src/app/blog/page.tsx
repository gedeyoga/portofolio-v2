import type { Metadata } from "next";

import { Suspense } from "react";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { SiteTail } from "@/features/profile/components/site-tail";
import { BlogTools } from "@/features/journal/components/blog-tools";
import { getArticleSummaries } from "@/features/journal/queries";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

const INTRO =
  "Short pieces about data models, interface states, and the parts of shipping software that don't fit in a case study. Written while building, not after.";

export const metadata: Metadata = pageMetadata({
  title: "Notes on building software",
  description: INTRO,
  path: "/blog",
});

export default async function BlogPage() {
  const articles = await getArticleSummaries();

  return (
    <>
      <Section spacing="hero" as="div">
        <Container>
          <SectionIntro
            titleAs="h1"
            label="BLOG / 01 — NOTES ON BUILDING SOFTWARE"
            title="Notes from the work, not the pitch."
            intro={INTRO}
          />
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <Suspense fallback={<p className="text-label text-subtle">Loading notes…</p>}>
            <BlogTools articles={articles} />
          </Suspense>
        </Container>
      </Section>

      <SiteTail />
    </>
  );
}
