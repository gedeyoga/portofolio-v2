import Image from "next/image";
import Link from "next/link";

import { routes } from "@/config/routes";
import type { Project } from "@/lib/content/schema";

export type ProjectRowProps = { project: Project; index: number };

export function ProjectRow({ project, index }: ProjectRowProps) {
  return (
    <Link
      href={routes.work(project.slug)}
      className="motion-hover-line group grid gap-4 border-t border-line-default py-5 lg:grid-cols-12 lg:items-center lg:gap-6"
    >
      <span className="text-label text-subtle lg:col-span-1">
        {String(index + 1).padStart(2, "0")}
      </span>

      <span className="motion-title text-display-sm text-fg-default lg:col-span-3">
        {project.title}
      </span>

      <span className="text-label text-accent lg:col-span-2">{project.rowCategory}</span>

      <span className="text-body-sm text-muted lg:col-span-3">{project.summary}</span>

      <span className="text-label text-subtle lg:col-span-1">{project.year}</span>

      <span className="relative block aspect-[5/3] w-full overflow-hidden bg-raised lg:col-span-2">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          sizes="(min-width: 1024px) 180px, 100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </span>
    </Link>
  );
}
