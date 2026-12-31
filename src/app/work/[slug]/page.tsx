import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/seo/json-ld";
import { ProjectDetail } from "@/features/work/components/project-detail";
import { SiteTail } from "@/features/profile/components/site-tail";
import { getAdjacentProject, getProject, getProjects } from "@/lib/content";
import { breadcrumbJsonLd, creativeWorkJsonLd } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 300;

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) return { title: "Not found", robots: { index: false, follow: false } };

  return pageMetadata({
    title: `${project.title} — Selected work`,
    description: project.seo.description,
    path: `/work/${project.slug}`,
    image: project.cover.src,
    noindex: project.seo.noindex,
  });
}

export default async function WorkDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const next = await getAdjacentProject(slug);

  return (
    <>
      <ProjectDetail project={project} next={next?.slug === slug ? null : next} />
      <JsonLd data={creativeWorkJsonLd(project)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Selected work", path: "/#work" },
          { name: project.title, path: `/work/${project.slug}` },
        ])}
      />
      <SiteTail />
    </>
  );
}
