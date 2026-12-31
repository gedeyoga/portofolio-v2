import { Container } from "@/components/ui/container";
import { Label } from "@/components/ui/label";
import { Rule } from "@/components/ui/rule";
import { Section } from "@/components/ui/section";
import type { Profile } from "@/lib/content/schema";

export function AboutTeaser({ profile }: { profile: Profile }) {
  const { teaser } = profile.about;

  return (
    <Section id="about" labelledBy="about-teaser-title" spacing="default">
      <Container className="flex flex-col gap-8">
        <Label tone="accent">ABOUT</Label>
        <h2 id="about-teaser-title" className="text-display-md max-w-prose text-fg-default">
          {teaser.title}
        </h2>
        <div className="flex flex-col gap-5 md:max-w-about">
          {teaser.paragraphs.map((paragraph) => (
            <p key={paragraph} className="text-body text-muted">
              {paragraph}
            </p>
          ))}
        </div>
        <Rule inset="page" />
        <Label>{teaser.toolkit.join(" · ")}</Label>
      </Container>
    </Section>
  );
}
