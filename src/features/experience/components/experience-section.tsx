import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ExperienceRow } from "@/components/sections/experience-row";
import { SectionHeading } from "@/components/sections/section-heading";
import type { Experience } from "@/lib/content/schema";

export function ExperienceSection({ experiences }: { experiences: readonly Experience[] }) {
  return (
    <Section id="experience" labelledBy="experience-title" spacing="default">
      <Container className="flex flex-col gap-8">
        <SectionHeading id="experience-title" label="03 — EXPERIENCE" title="Work in context." />
        <div className="flex flex-col">
          {experiences.map((experience) => (
            <ExperienceRow key={experience.slug} experience={experience} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
