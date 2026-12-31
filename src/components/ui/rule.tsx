import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils/cn";

const ruleVariants = cva("border-t border-line-default", {
  variants: {
    inset: {
      page: "w-full",
      container: "mx-auto w-full max-w-content px-(--layout-gutter)",
      none: "w-full",
    },
  },
  defaultVariants: { inset: "container" },
});

export type RuleProps = VariantProps<typeof ruleVariants> & { className?: string };

export function Rule({ inset, className }: RuleProps) {
  if (inset === "container") {
    return (
      <div className={cn(ruleVariants({ inset }), className)} aria-hidden="true">
        <hr className="border-t border-line-default" />
      </div>
    );
  }

  return <hr className={cn(ruleVariants({ inset }), className)} aria-hidden="true" />;
}
