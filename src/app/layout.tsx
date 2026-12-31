import type { Metadata } from "next";
import Script from "next/script";
import type { ReactNode } from "react";

import { SiteHeader } from "@/components/layout/site-header";
import { JsonLd } from "@/components/seo/json-ld";
import { getProfile, getSite } from "@/lib/content";
import { rootGraphJsonLd } from "@/lib/seo/json-ld";
import { site } from "@/config/site";

import { mono, sans, serif } from "./fonts";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const [siteConfig, profile] = await Promise.all([getSite(), getProfile()]);

  return {
    metadataBase: new URL(site.url),
    title: {
      default: "Gede Yoga — Fullstack developer in Bali",
      template: site.titleTemplate,
    },
    description: siteConfig.description,
    applicationName: site.name,
    manifest: "/manifest.webmanifest",
    authors: [{ name: profile.fullName, url: site.url }],
    creator: profile.fullName,
    publisher: profile.fullName,
    alternates: {
      canonical: "/",
      types: { "application/rss+xml": "/rss.xml" },
    },
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: site.name,
      url: site.url,
      title: "Gede Yoga — Fullstack developer in Bali",
      description: siteConfig.description,
      images: [{ url: "/og-default.png", width: 1200, height: 630, alt: "Gede Yoga portfolio" }],
    },
    twitter: { card: "summary_large_image" },
    robots: { index: true, follow: true },
    icons: { icon: ["/favicon.ico", "/icon.png"], apple: "/apple-icon.png" },
    formatDetection: { telephone: false, address: false, email: false },
  };
}

/**
 * Dipasang sebelum paint agar tidak ada flash tema. Tidak memakai cookie supaya
 * halaman tetap bisa static. `data-color` adalah satu-satunya switch tema.
 */
const themeScript = `
  (function () {
    try {
      var stored = localStorage.getItem("theme");
      var dark = stored
        ? stored === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.dataset.color = dark ? "Dark" : "Light";
      document.documentElement.style.colorScheme = dark ? "dark" : "light";
    } catch (error) {}
  })();
`;

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [siteConfig, profile] = await Promise.all([getSite(), getProfile()]);

  return (
    <html
      lang="en"
      data-color="Light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${serif.variable} ${sans.variable} ${mono.variable}`}
    >
      <body className="motion-surface text-body font-body">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>

        <a
          href="#main"
          className="focus:text-ui sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:bg-bg-default focus:px-4 focus:py-2 focus:text-fg-default"
        >
          Skip to content
        </a>

        <SiteHeader email={profile.email} />
        <main id="main">{children}</main>

        <JsonLd
          data={rootGraphJsonLd({
            profile,
            siteName: siteConfig.name,
            locale: siteConfig.locale,
          })}
        />
      </body>
    </html>
  );
}
