import { FooterCta } from "@/components/layout/footer-cta";
import { SiteFooter } from "@/components/layout/site-footer";
import { getProfile, getSite } from "@/lib/content";

/** Komposisi CTA + footer yang dipakai semua halaman kecuali /contact. */
export async function SiteTail() {
  const [siteConfig, profile] = await Promise.all([getSite(), getProfile()]);

  return (
    <>
      <FooterCta email={profile.email} />
      <SiteFooter siteConfig={siteConfig} socials={profile.socials} />
    </>
  );
}
