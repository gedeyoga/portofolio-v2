import { Container } from "@/components/ui/container";
import { Figure } from "@/components/ui/figure";
import { Label } from "@/components/ui/label";
import { MetaList } from "@/components/ui/meta-list";
import { Section } from "@/components/ui/section";
import type { MetaItem, Profile } from "@/lib/content/schema";

import { Principles } from "./principles";

function aboutMeta(profile: Profile): MetaItem[] {
  return [
    { label: "BASED", value: profile.location },
    { label: "SINCE", value: profile.since },
    { label: "FOCUS", value: profile.about.focus },
    { label: "STATUS", value: profile.availability },
  ];
}

export function AboutBody({ profile }: { profile: Profile }) {
  return (
    <>
      <Section spacing="hero" as="div">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-2xl">
          <div className="flex flex-col gap-5 lg:col-span-7">
            <Label tone="accent">ABOUT / 01</Label>
            <Label>{profile.tagline}</Label>
            <h1 className="text-display-md text-fg-default">{profile.about.title}</h1>
            <p className="text-lead max-w-prose text-muted">{profile.about.intro}</p>
            <MetaList items={aboutMeta(profile)} />
          </div>
          <div className="lg:col-span-5">
            <Figure
              image={profile.portrait}
              ratio="portrait"
              priority
              sizes="(min-width: 1024px) 420px, 100vw"
              figure="FIG. 01 — GEDE YOGA, BALI"
            />
          </div>
        </Container>
      </Section>

      <Section spacing="default">
        <Container className="flex flex-col gap-8">
          <Label tone="accent">01 — WHO I AM</Label>
          <h2 className="text-display-sm text-fg-default">{profile.about.manifesto}</h2>
          <div className="flex flex-col gap-5 md:max-w-about">
            {profile.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-body text-muted">
                {paragraph}
              </p>
            ))}
          </div>
        </Container>
      </Section>

      <Principles profile={profile} />

      <Section spacing="default">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <Label tone="accent">02 — HOW I WORK</Label>
            <Label>IN CONTEXT</Label>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {profile.about.photos.map((photo) => (
              <Figure
                key={photo.figure}
                image={photo.image}
                ratio="cover"
                figure={photo.figure}
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section spacing="default">
        <Container className="grid gap-8 lg:grid-cols-2 lg:gap-2xl">
          <div className="flex flex-col gap-5">
            <Label tone="accent">03 — EDUCATION</Label>
            {profile.about.education.map((item) => (
              <div
                key={item.institution}
                className="flex flex-col gap-3xs border-t border-line-default pt-5"
              >
                <span className="text-label text-subtle">{item.period}</span>
                <span className="text-card-title text-fg-default">{item.institution}</span>
                <span className="text-body-sm text-muted">{item.program}</span>
                {item.note && <span className="text-caption text-subtle">{item.note}</span>}
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-5">
            <Label tone="accent">ELSEWHERE</Label>
            {profile.about.elsewhere.map((group) => (
              <div
                key={group.label}
                className="flex flex-col gap-3xs border-t border-line-default pt-5"
              >
                <span className="text-label text-subtle">{group.label}</span>
                {group.items.map((item) => (
                  <span key={item} className="text-body-sm text-muted">
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
