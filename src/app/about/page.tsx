import type { Metadata } from "next";

import { JsonLd } from "@/components/seo/json-ld";
import { AboutBody } from "@/features/profile/components/about-body";
import { SiteTail } from "@/features/profile/components/site-tail";
import { getProfile } from "@/lib/content";
import { breadcrumbJsonLd, profilePageJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  return pageMetadata({
    title: "About",
    description: profile.seo.description,
    path: "/about",
  });
}

export default async function AboutPage() {
  const profile = await getProfile();

  return (
    <>
      <AboutBody profile={profile} />
      <JsonLd data={profilePageJsonLd(profile)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <SiteTail />
    </>
  );
}
