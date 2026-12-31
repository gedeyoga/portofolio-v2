import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";

import { cn } from "@/lib/utils/cn";

import { Arrow } from "./arrow";

const actionVariants = cva("motion-interactive group inline-flex items-center gap-xs", {
  variants: {
    variant: {
      "inline-primary": "text-accent",
      "inline-secondary": "text-ui text-fg-default",
      button:
        "min-h-(--target-touch) border border-line-default px-5 text-ui text-fg-default hover:border-strong",
    },
  },
  defaultVariants: { variant: "inline-primary" },
});

export type ActionLinkProps = VariantProps<typeof actionVariants> & {
  label: string;
  href: string;
  external?: boolean;
  icon?: "none" | "arrow-right" | "arrow-up-right" | "arrow-down";
  className?: string;
};

export function ActionLink({
  label,
  href,
  external = false,
  icon = "none",
  variant,
  className,
}: ActionLinkProps) {
  const content = (
    <>
      <span className={cn("text-ui", variant !== "button" && "motion-underline")}>{label}</span>
      {external && <span className="sr-only"> (opens in new tab)</span>}
      {icon !== "none" && (
        <Arrow
          direction={icon === "arrow-right" ? "right" : icon === "arrow-down" ? "down" : "up-right"}
        />
      )}
    </>
  );

  const classes = cn(actionVariants({ variant }), className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
