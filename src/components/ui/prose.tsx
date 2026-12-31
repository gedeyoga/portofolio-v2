import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

/** Satu gaya untuk seluruh body artikel. Heading h2 tidak boleh h1. */
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "motion-prose text-body max-w-prose text-muted",
        "[&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4",
        "[&_aside]:my-8 [&_aside]:border-l [&_aside]:border-accent [&_aside]:pl-6",
        "[&_aside_p]:text-body-sm [&_aside_p]:mb-2",
        "[&_blockquote]:my-8 [&_blockquote]:border-l [&_blockquote]:border-accent [&_blockquote]:pl-6",
        "[&_blockquote_p]:text-display-sm [&_blockquote_p]:text-fg-default",
        "[&_h2]:text-display-sm [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:scroll-mt-8 [&_h2]:text-fg-default",
        "[&_hr]:my-8 [&_hr]:border-t [&_hr]:border-line-default",
        "[&_li]:mb-2 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-6",
        "[&_p]:mb-6 [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-6",
        className,
      )}
    >
      {children}
    </div>
  );
}
