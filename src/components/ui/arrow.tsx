import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils/cn";

const arrowVariants = cva("motion-arrow inline-block leading-none", {
  variants: {
    direction: {
      right: "",
      "up-right": "",
      down: "inline-block",
    },
  },
  defaultVariants: { direction: "right" },
});

const glyphs = {
  right: "→",
  "up-right": "↗",
  down: "↓",
} as const;

export type ArrowProps = VariantProps<typeof arrowVariants> & { className?: string };

export function Arrow({ direction = "right", className }: ArrowProps) {
  return (
    <span aria-hidden="true" className={cn(arrowVariants({ direction }), className)}>
      {glyphs[direction ?? "right"]}
    </span>
  );
}
