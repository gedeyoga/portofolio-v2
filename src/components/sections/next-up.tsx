import Link from "next/link";

import { Arrow } from "@/components/ui/arrow";
import { Label } from "@/components/ui/label";

export type NextUpProps = {
  label: string;
  title: string;
  href: string;
};

export function NextUp({ label, title, href }: NextUpProps) {
  return (
    <Link
      href={href}
      className="motion-hover-line group flex flex-col gap-5 border-t border-line-default py-8 lg:flex-row lg:items-end lg:justify-between"
    >
      <div className="flex flex-col gap-4">
        <Label tone="accent">{label}</Label>
        <span className="text-display-sm text-fg-default">{title}</span>
      </div>
      <Arrow className="text-accent" />
    </Link>
  );
}
