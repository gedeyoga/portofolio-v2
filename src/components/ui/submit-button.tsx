import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

export function SubmitButton({
  pending = false,
  children,
  className,
}: {
  pending?: boolean;
  children: ReactNode;
  className?: string;
}) {
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "motion-press text-ui inline-flex min-h-(--target-touch) items-center justify-center border border-fg-default bg-fg-default px-6 text-bg-default hover:border-accent hover:bg-accent",
        pending && "cursor-wait opacity-80",
        className,
      )}
    >
      {pending ? "Sending…" : children}
    </button>
  );
}
