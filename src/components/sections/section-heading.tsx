import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

import { Label } from "@/components/ui/label";

export type SectionHeadingProps = {
  label: string;
  title: ReactNode;
  meta?: string;
  size?: "sm" | "md";
  id?: string;
  className?: string;
};

export function SectionHeading({
  label,
  title,
  meta,
  size = "sm",
  id,
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn("flex flex-col gap-5", className)}>
      <Label tone="accent">{label}</Label>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <h2
          id={id}
          className={
            size === "md" ? "text-display-md text-fg-default" : "text-display-sm text-fg-default"
          }
        >
          {title}
        </h2>
        {meta && <Label className="lg:pb-2">{meta}</Label>}
      </div>
    </header>
  );
}
