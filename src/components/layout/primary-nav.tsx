"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { navItems } from "@/config/nav";
import { cn } from "@/lib/utils/cn";

function isActive(match: string, pathname: string): boolean {
  if (match === "work") return pathname === "/" || pathname.startsWith("/work");
  return pathname === `/${match}` || pathname.startsWith(`/${match}/`);
}

/** Hanya halaman nyata yang memakai aria-current; anchor tidak. */
export function PrimaryNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="hidden lg:block">
      <ul className="flex items-center gap-2xl">
        {navItems.map((item) => {
          const anchored = item.href.includes("#");
          const active = !anchored && isActive(item.match, pathname);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "motion-interactive text-label hover:text-fg-default",
                  active ? "text-fg-default" : "text-subtle",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
