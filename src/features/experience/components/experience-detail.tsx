import { Container } from "@/components/ui/container";
import { Label } from "@/components/ui/label";
import { MetaList } from "@/components/ui/meta-list";
import { Section } from "@/components/ui/section";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { Gallery } from "@/components/sections/gallery";
import { PageHeader } from "@/components/sections/page-header";
import { StackTable } from "@/components/sections/stack-table";
import type { Experience } from "@/lib/content/schema";
import { formatPeriod } from "@/lib/utils/format-date";

export function ExperienceDetail({ experience, index }: { experience: Experience; index: number }) {
  return (
    <>
      <Section spacing="hero" as="div">
        <Container className="flex flex-col gap-8">
          <PageHeader
            kind="experience"
            label={`EXPERIENCE / ${String(index + 1).padStart(2, "0")}`}
            sublabel={`${experience.location.toUpperCase()} · ${experience.employmentType.toUpperCase()}${
              experience.team ? ` · ${experience.team.toUpperCase()}` : ""
            }`}
            badge={experience.employmentType}
            title={experience.company}
            dek={experience.summary}
          >
            <div className="flex flex-col gap-5 border-t border-line-default pt-5">
              <Label>{experience.current ? "CURRENT ROLE" : "ROLE"}</Label>
              <span className="text-card-title text-fg-default">{experience.role}</span>
              <MetaList items={experience.meta} />
            </div>
          </PageHeader>
        </Container>
      </Section>

      {experience.roles.length > 0 && (
        <Section spacing="default">
          <Container className="flex flex-col gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <Label tone="accent">01 — ROLE HISTORY</Label>
              <Label>2 ROLES, ONE TEAM</Label>
            </div>
            <div className="flex flex-col">
              {experience.roles.map((role) => (
                <div
                  key={role.title}
                  className="grid gap-3 border-t border-line-default py-5 md:grid-cols-12 md:gap-6"
                >
                  <span className="text-label text-subtle md:col-span-2">
                    {formatPeriod(role.start, role.end)}
                  </span>
                  <span className="text-card-title text-fg-default md:col-span-4">
                    {role.title}
                  </span>
                  <span className="text-body-sm text-muted md:col-span-6">{role.description}</span>
                </div>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {experience.responsibilities.length > 0 && (
        <Section spacing="default">
          <Container>
            <FeatureGrid
              items={experience.responsibilities}
              columns={2}
              label="02 — RESPONSIBILITIES"
              meta="04 AREAS OF WORK"
            />
          </Container>
        </Section>
      )}

      {experience.highlights.length > 0 && (
        <Section spacing="default">
          <Container>
            <FeatureGrid
              items={experience.highlights}
              label="03 — HIGHLIGHTS"
              meta="WHAT CHANGED"
            />
          </Container>
        </Section>
      )}

      {experience.stack.length > 0 && (
        <Section spacing="default">
          <Container className="flex flex-col gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <Label tone="accent">04 — TOOLS</Label>
              <Label>DAILY WORK</Label>
            </div>
            <StackTable items={experience.stack} />
          </Container>
        </Section>
      )}

      {experience.gallery.length > 0 && (
        <Section spacing="default">
          <Container className="flex flex-col gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <Label tone="accent">05 — GALLERY</Label>
              <Label>FIG. 05 — 07 · AT BALIMMO</Label>
            </div>
            <Gallery items={experience.gallery} />
          </Container>
        </Section>
      )}
    </>
  );
}
