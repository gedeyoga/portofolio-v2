import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/seo/json-ld";
import { ExperienceDetail } from "@/features/experience/components/experience-detail";
import { SiteTail } from "@/features/profile/components/site-tail";
import { getExperience, getExperiences } from "@/lib/content";
import { breadcrumbJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 300;

export async function generateStaticParams() {
  const experiences = await getExperiences();
  return experiences.map((experience) => ({ slug: experience.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const experience = await getExperience(slug);

  if (!experience) return { title: "Not found", robots: { index: false, follow: false } };

  return pageMetadata({
    title: `${experience.company}, ${experience.role} — Experience`,
    description: experience.seo.description,
    path: `/experience/${experience.slug}`,
    noindex: experience.seo.noindex,
  });
}

export default async function ExperienceDetailPage({ params }: Props) {
  const { slug } = await params;
  const experience = await getExperience(slug);
  if (!experience) notFound();

  const experiences = await getExperiences();
  const index = experiences.findIndex((item) => item.slug === experience.slug);

  return (
    <>
      <ExperienceDetail experience={experience} index={index} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Experience", path: "/#experience" },
          { name: experience.company, path: `/experience/${experience.slug}` },
        ])}
      />
      <SiteTail />
    </>
  );
}
