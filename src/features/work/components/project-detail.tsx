import { Container } from "@/components/ui/container";
import { Figure } from "@/components/ui/figure";
import { Label } from "@/components/ui/label";
import { MetaList } from "@/components/ui/meta-list";
import { Section } from "@/components/ui/section";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { Gallery } from "@/components/sections/gallery";
import { NextUp } from "@/components/sections/next-up";
import { PageHeader } from "@/components/sections/page-header";
import { StackTable } from "@/components/sections/stack-table";
import { routes } from "@/config/routes";
import type { MetaItem, Project } from "@/lib/content/schema";

function projectMeta(project: Project): MetaItem[] {
  return [
    { label: "TYPE", value: project.projectType },
    { label: "CLIENT", value: project.client },
    { label: "YEAR", value: project.year },
    { label: "DURATION", value: project.duration },
    { label: "SCOPE", value: project.scope },
  ];
}

export type ProjectDetailProps = { project: Project; next: Project | null };

export function ProjectDetail({ project, next }: ProjectDetailProps) {
  return (
    <>
      <Section spacing="hero" as="div">
        <Container className="flex flex-col gap-8">
          <PageHeader
            kind="project"
            label={`01 — PROJECT · ${project.category}`}
            badge={project.rowCategory}
            title={project.title}
            dek={project.dek}
          >
            <div className="flex flex-col gap-5 border-t border-line-default pt-5">
              <Label>ROLE · {project.role}</Label>
              <MetaList items={projectMeta(project)} />
            </div>
          </PageHeader>
        </Container>
      </Section>

      <Section spacing="compact" as="div">
        <Container>
          <Figure
            image={project.cover}
            ratio="wide"
            priority
            figure={project.coverFigure}
            note={project.coverNote}
            sizes="100vw"
          />
        </Container>
      </Section>

      <Section spacing="default">
        <Container>
          <FeatureGrid
            items={project.features}
            label="02 — FEATURES"
            meta={`${String(project.features.length).padStart(2, "0")} CORE FEATURES`}
          />
        </Container>
      </Section>

      <Section spacing="default">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Label tone="accent">03 — TECH STACK</Label>
            <Label>CHOSEN FOR ITERATION SPEED, NOT NOVELTY</Label>
          </div>
          <StackTable items={project.stack} />
        </Container>
      </Section>

      {project.gallery.length > 0 && (
        <Section spacing="default">
          <Container className="flex flex-col gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <Label tone="accent">04 — GALLERY</Label>
              <Label>{project.galleryMeta}</Label>
            </div>
            <Gallery items={project.gallery} />
          </Container>
        </Section>
      )}

      {next && (
        <Section spacing="default" as="div">
          <Container>
            <NextUp label="NEXT PROJECT" title={next.title} href={routes.work(next.slug)} />
          </Container>
        </Section>
      )}
    </>
  );
}
