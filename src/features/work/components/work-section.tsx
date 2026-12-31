import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ProjectRow } from "@/components/sections/project-row";
import { SectionHeading } from "@/components/sections/section-heading";
import type { Project } from "@/lib/content/schema";

export type WorkSectionProps = { projects: readonly Project[]; countLabel: string };

export function WorkSection({ projects, countLabel }: WorkSectionProps) {
  return (
    <Section id="work" labelledBy="work-title" spacing="default">
      <Container className="flex flex-col gap-8">
        <SectionHeading
          id="work-title"
          label="01 — SELECTED WORK"
          title="Work that had to work."
          meta={countLabel}
        />
        <div className="flex flex-col">
          {projects.map((project, index) => (
            <ProjectRow key={project.slug} project={project} index={index} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
