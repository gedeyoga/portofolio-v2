import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

import { Label } from "./label";

export type SectionIntroProps = {
  label: string;
  title: ReactNode;
  intro?: string;
  align?: "start" | "between";
  titleAs?: "h1" | "h2";
  id?: string;
  className?: string;
};

export function SectionIntro({
  label,
  title,
  intro,
  align = "start",
  titleAs: Tag = "h2",
  id,
  className,
}: SectionIntroProps) {
  return (
    <header
      className={cn(
        "flex flex-col gap-4",
        align === "between" && "lg:flex-row lg:items-end lg:justify-between",
        className,
      )}
    >
      <div className="flex flex-col gap-4">
        <Label tone="accent">{label}</Label>
        <Tag id={id} className="text-display-sm text-fg-default">
          {title}
        </Tag>
      </div>
      {intro && <p className="text-lead text-muted lg:w-1/3">{intro}</p>}
    </header>
  );
}
