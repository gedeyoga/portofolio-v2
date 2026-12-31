import Link from "next/link";

import { routes } from "@/config/routes";
import type { Experience } from "@/lib/content/schema";
import { formatPeriod } from "@/lib/utils/format-date";

export function ExperienceRow({ experience }: { experience: Experience }) {
  return (
    <Link
      href={routes.experience(experience.slug)}
      className="motion-hover-line group grid gap-3 border-t border-line-default py-5 lg:grid-cols-12 lg:gap-6"
    >
      <span className="text-label text-subtle lg:col-span-2">
        {formatPeriod(experience.period.start, experience.period.end)}
      </span>
      <span className="flex flex-col gap-3xs lg:col-span-4">
        <span className="motion-title text-card-title text-fg-default">{experience.company}</span>
        <span className="text-body-sm text-muted">{experience.role}</span>
      </span>
      <span className="text-body-sm text-muted lg:col-span-6">{experience.summary}</span>
    </Link>
  );
}
