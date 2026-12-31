import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

import { Label } from "@/components/ui/label";

export type PageHeaderProps = {
  kind: "project" | "experience" | "article" | "blog" | "about" | "contact";
  label: string;
  sublabel?: string;
  badge?: string;
  title: ReactNode;
  dek?: string;
  children?: ReactNode;
  className?: string;
};

const titleStyles = {
  project: "text-page-title",
  experience: "text-page-title",
  article: "text-article-title",
  blog: "text-display-md",
  about: "text-display-md",
  contact: "text-display-md",
} as const;

export function PageHeader({
  kind,
  label,
  sublabel,
  badge,
  title,
  dek,
  children,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn("flex flex-col gap-5", className)}>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex flex-col gap-xs">
          <Label tone="accent">{label}</Label>
          {sublabel && <Label>{sublabel}</Label>}
        </div>
        {badge && <Label>{badge}</Label>}
      </div>

      <h1 className={cn(titleStyles[kind], "text-fg-default")}>{title}</h1>
      {dek && <p className="text-lead max-w-prose text-muted">{dek}</p>}
      {children}
    </header>
  );
}
