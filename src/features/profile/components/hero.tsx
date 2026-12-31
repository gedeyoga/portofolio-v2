import { ActionLink } from "@/components/ui/action-link";
import { Container } from "@/components/ui/container";
import { Figure } from "@/components/ui/figure";
import { Label } from "@/components/ui/label";
import { MetaList } from "@/components/ui/meta-list";
import { Section } from "@/components/ui/section";
import { routes } from "@/config/routes";
import type { Profile } from "@/lib/content/schema";

import { getHeroMeta } from "../queries";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <Section spacing="hero" as="div">
      <Container className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-2xl">
        <div className="flex flex-col gap-5 lg:order-1 lg:col-span-5">
          <Label tone="accent">{profile.kicker}</Label>
          <h1 className="text-display-xl text-fg-default">{profile.headline}</h1>
          <p className="text-lead max-w-prose text-muted">{profile.intro}</p>
          <div className="flex flex-wrap items-center gap-5">
            <ActionLink label="Selected work" href={routes.anchors.work} icon="arrow-down" />
            <ActionLink
              label="Get in touch"
              href={routes.contact}
              variant="inline-secondary"
              icon="arrow-up-right"
            />
          </div>
        </div>

        <div className="lg:order-3 lg:col-span-4">
          <Figure
            image={profile.portrait}
            ratio="portrait"
            priority
            sizes="(min-width: 1024px) 320px, 100vw"
            figure="FIG. 01 — GEDE YOGA, BALI"
          />
        </div>

        <div className="lg:order-2 lg:col-span-3">
          <MetaList items={getHeroMeta(profile)} orientation="stack" />
        </div>
      </Container>
    </Section>
  );
}
