import type { SiteConfigInput } from "@/lib/content/schema";

/**
 * Fixtures situs (bukan config teknis). `url` di sini adalah fallback kanonik;
 * mock-source menimpanya dengan NEXT_PUBLIC_SITE_URL agar staging tetap benar.
 */
export const site: SiteConfigInput = {
  name: "Gede Yoga",
  url: "https://gedeyoga.com",
  locale: "en",
  description:
    "Portfolio of Gede Yoga Permana Putra, a fullstack developer in Bali building fast, accessible products for property and hospitality teams.",
  footer: {
    copyright: "© 2026 GEDE YOGA PERMANA PUTRA",
    locale: "MADE IN BALI",
    pageLabel: "PAGE 01 — 06",
  },
  defaultOgImage: {
    src: "/og-default.png",
    alt: "Portfolio of Gede Yoga — websites and product interfaces built in Bali.",
    width: 1200,
    height: 630,
  },
};
