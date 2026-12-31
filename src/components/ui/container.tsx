import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

const containerVariants = cva("mx-auto w-full", {
  variants: {
    size: {
      content: "max-w-content px-(--layout-gutter)",
      prose: "max-w-prose px-(--layout-gutter)",
      full: "",
    },
  },
  defaultVariants: { size: "content" },
});

export type ContainerProps = VariantProps<typeof containerVariants> & {
  children: ReactNode;
  className?: string;
};

export function Container({ size, children, className }: ContainerProps) {
  return <div className={cn(containerVariants({ size }), className)}>{children}</div>;
}
