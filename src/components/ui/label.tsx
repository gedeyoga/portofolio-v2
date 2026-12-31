import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

const labelVariants = cva("", {
  variants: {
    tone: {
      accent: "text-accent",
      subtle: "text-subtle",
      muted: "text-muted",
      inherit: "text-inherit",
    },
    size: { md: "text-label", sm: "text-label-sm" },
  },
  defaultVariants: { tone: "subtle", size: "md" },
});

export type LabelProps = VariantProps<typeof labelVariants> & {
  children: ReactNode;
  className?: string;
};

export function Label({ tone, size, children, className }: LabelProps) {
  return <span className={cn(labelVariants({ tone, size }), className)}>{children}</span>;
}
