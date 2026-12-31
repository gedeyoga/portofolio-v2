import { Container } from "@/components/ui/container";
import { ActionLink } from "@/components/ui/action-link";
import { Section } from "@/components/ui/section";
import { JournalCard } from "@/components/sections/journal-card";
import { SectionHeading } from "@/components/sections/section-heading";
import { routes } from "@/config/routes";
import type { ArticleSummary } from "@/lib/content/schema";

export function JournalSection({ articles }: { articles: readonly ArticleSummary[] }) {
  return (
    <Section id="journal" labelledBy="journal-title" spacing="default">
      <Container className="flex flex-col gap-8">
        <SectionHeading id="journal-title" label="04 — JOURNAL" title="Notes from the work." />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <JournalCard key={article.slug} article={article} />
          ))}
        </div>
        <ActionLink label="All articles" href={routes.blog} icon="arrow-right" />
      </Container>
    </Section>
  );
}
