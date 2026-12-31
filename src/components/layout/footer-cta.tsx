import { ActionLink } from "@/components/ui/action-link";
import { Container } from "@/components/ui/container";
import { Label } from "@/components/ui/label";
import { Section } from "@/components/ui/section";
import { routes } from "@/config/routes";

export function FooterCta({ email }: { email: string }) {
  return (
    <Section spacing="default" className="border-t border-line-default">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Label tone="accent">GET IN TOUCH</Label>
          <Label>OPEN TO SELECT PROJECTS</Label>
        </div>

        <h2 className="text-display-lg text-fg-default">
          Let&apos;s build something worth keeping.
        </h2>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <a
            href={`mailto:${email}`}
            className="text-lead text-accent underline-offset-4 hover:underline"
          >
            {email}
          </a>
          <ActionLink
            label="Start a conversation"
            href={routes.contact}
            variant="button"
            icon="arrow-up-right"
          />
        </div>
      </Container>
    </Section>
  );
}
