import Link from "next/link";

import { portfolioLabel } from "@/config/copy";
import { routes } from "@/config/routes";
import { site } from "@/config/site";

import { MobileMenu } from "./mobile-menu";
import { PrimaryNav } from "./primary-nav";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader({ email }: { email: string }) {
  return (
    <header className="border-b border-line-default">
      <div className="mx-auto flex w-full max-w-content items-center justify-between gap-6 px-(--layout-gutter) py-4">
        <Link href={routes.home} className="text-wordmark text-fg-default">
          {site.name} <span aria-hidden="true">©</span>
        </Link>

        <PrimaryNav />

        <div className="flex items-center gap-4">
          <span className="text-label hidden text-subtle md:block">{portfolioLabel}</span>
          <ThemeToggle />
          <MobileMenu email={email} />
        </div>
      </div>
    </header>
  );
}
