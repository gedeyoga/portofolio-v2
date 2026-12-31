import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

const sectionVariants = cva("", {
  variants: {
    spacing: {
      hero: "py-(--layout-section-y-lg)",
      default: "py-(--layout-section-y)",
      compact: "py-6",
      none: "",
    },
  },
  defaultVariants: { spacing: "default" },
});

export type SectionProps = VariantProps<typeof sectionVariants> & {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div";
  labelledBy?: string;
};

export function Section({
  spacing,
  children,
  className,
  id,
  as: Tag = "section",
  labelledBy,
}: SectionProps) {
  return (
    <Tag
      id={id}
      aria-labelledby={labelledBy}
      className={cn(sectionVariants({ spacing }), className)}
    >
      {children}
    </Tag>
  );
}
