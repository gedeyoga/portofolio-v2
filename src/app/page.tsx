import type { Metadata } from "next";

import { AboutTeaser } from "@/features/profile/components/about-teaser";
import { Hero } from "@/features/profile/components/hero";
import { SiteTail } from "@/features/profile/components/site-tail";
import { ExperienceSection } from "@/features/experience/components/experience-section";
import { getLandingExperiences } from "@/features/experience/queries";
import { JournalSection } from "@/features/journal/components/journal-section";
import { getLandingArticles } from "@/features/journal/queries";
import { WorkSection } from "@/features/work/components/work-section";
import { getLandingProjects, getProjectCountLabel } from "@/features/work/queries";
import { getProfile } from "@/lib/content";
import { pageMetadata } from "@/lib/seo/metadata";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();

  return {
    ...pageMetadata({
      title: "Fullstack developer in Bali",
      description: profile.seo.description,
      path: "/",
    }),
    title: { absolute: "Gede Yoga — Fullstack developer in Bali" },
  };
}

export default async function HomePage() {
  const [profile, projects, experiences, articles, countLabel] = await Promise.all([
    getProfile(),
    getLandingProjects(),
    getLandingExperiences(),
    getLandingArticles(),
    getProjectCountLabel(),
  ]);

  return (
    <>
      <Hero profile={profile} />
      <WorkSection projects={projects} countLabel={countLabel} />
      <AboutTeaser profile={profile} />
      <ExperienceSection experiences={experiences} />
      <JournalSection articles={articles} />
      <SiteTail />
    </>
  );
}
