import { Container } from "@/components/ui/container";
import { Label } from "@/components/ui/label";
import { Section } from "@/components/ui/section";
import type { Profile } from "@/lib/content/schema";

export function Principles({ profile }: { profile: Profile }) {
  return (
    <Section spacing="default">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Label tone="accent">02 — HOW I WORK</Label>
          <Label>THREE HABITS</Label>
        </div>
        <div className="grid gap-8 md:grid-cols-3 lg:gap-2xl">
          {profile.about.principles.map((principle, index) => (
            <div
              key={principle.title}
              className="flex flex-col gap-sm border-t border-line-default pt-5"
            >
              <span className="text-label text-subtle">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="text-card-title text-fg-default">{principle.title}</h3>
              <p className="text-body-sm text-muted">{principle.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
