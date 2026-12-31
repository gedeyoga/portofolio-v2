import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

export type TagProps = {
  children: ReactNode;
  selected?: boolean;
  as?: "button" | "span";
  onClick?: () => void;
  className?: string;
};

export function Tag({ children, selected = false, as = "span", onClick, className }: TagProps) {
  const classes = cn(
    "motion-interactive inline-flex min-h-(--target-touch) items-center justify-center border px-4 text-label",
    selected
      ? "border-fg-default bg-fg-default text-bg-default"
      : "border-line-default text-subtle hover:border-strong",
    className,
  );

  if (as === "button") {
    return (
      <button type="button" aria-pressed={selected} onClick={onClick} className={classes}>
        {children}
      </button>
    );
  }

  return <span className={classes}>{children}</span>;
}
