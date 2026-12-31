import type { ActionLink as ActionLinkData, SiteConfig } from "@/lib/content/schema";

import { ActionLink } from "@/components/ui/action-link";
import { Container } from "@/components/ui/container";

export type SiteFooterProps = {
  siteConfig: SiteConfig;
  socials: readonly ActionLinkData[];
};

export function SiteFooter({ siteConfig, socials }: SiteFooterProps) {
  return (
    <footer className="border-t border-line-default">
      <Container className="flex flex-col gap-4 py-5 md:flex-row md:items-center md:justify-between">
        <p className="text-label-sm text-subtle">{siteConfig.footer.copyright}</p>
        <ul className="flex flex-wrap gap-4">
          {socials.map((social) => (
            <li key={social.label}>
              <ActionLink
                label={social.label}
                href={social.href}
                external={social.external}
                icon={social.icon}
                className="text-label-sm text-subtle"
              />
            </li>
          ))}
        </ul>
        <div className="flex gap-4">
          <span className="text-label-sm text-subtle">{siteConfig.footer.locale}</span>
          <span className="text-label-sm text-subtle">{siteConfig.footer.pageLabel}</span>
        </div>
      </Container>
    </footer>
  );
}
