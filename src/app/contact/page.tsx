import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { ContactForm } from "@/features/contact/components/contact-form";
import { SiteFooter } from "@/components/layout/site-footer";
import { PageHeader } from "@/components/sections/page-header";
import { getProfile, getSite } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Let's build something worth keeping. Available for select projects in Bali.",
  path: "/contact",
});

export default async function ContactPage() {
  const [siteConfig, profile] = await Promise.all([getSite(), getProfile()]);

  return (
    <>
      <Section spacing="hero" as="div">
        <Container>
          <PageHeader
            kind="contact"
            label="CONTACT"
            title="Let's build something worth keeping."
            dek="Available for select projects in Bali. Tell me what you're building and when it needs to work."
          />
        </Container>
      </Section>

      <Section spacing="default">
        <Container className="grid gap-8 lg:grid-cols-2 lg:gap-2xl">
          <ContactForm />

          <aside className="flex flex-col gap-8">
            <div className="flex flex-col gap-3xs border-t border-line-default pt-5">
              <span className="text-label text-subtle">EMAIL</span>
              <a
                href={`mailto:${profile.email}`}
                className="text-lead text-accent underline-offset-4 hover:underline"
              >
                {profile.email}
              </a>
            </div>
            <div className="flex flex-col gap-3xs border-t border-line-default pt-5">
              <span className="text-label text-subtle">LOCATION</span>
              <span className="text-ui text-fg-default">{profile.location}</span>
            </div>
            <div className="flex flex-col gap-3xs border-t border-line-default pt-5">
              <span className="text-label text-subtle">ELSEWHERE</span>
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noopener noreferrer" : undefined}
                  className="text-ui text-accent underline-offset-4 hover:underline"
                >
                  {social.label}
                  {social.external && <span className="sr-only"> (opens in new tab)</span>}
                </a>
              ))}
            </div>
          </aside>
        </Container>
      </Section>

      <SiteFooter siteConfig={siteConfig} socials={profile.socials} />
    </>
  );
}
