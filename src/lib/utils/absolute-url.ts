import "server-only";

import { env } from "@/config/env";

/** Gabung path dengan NEXT_PUBLIC_SITE_URL; selalu satu slash. */
export function absoluteUrl(path = "/"): string {
  const base = env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  if (path === "" || path === "/") return base;

  const suffix = path.startsWith("/") ? path : `/${path}`;

  return `${base}${suffix}`;
}
