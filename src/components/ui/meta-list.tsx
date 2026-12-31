import type { MetaItem as MetaItemData } from "@/lib/content/schema";

import { cn } from "@/lib/utils/cn";

export type MetaListProps = {
  items: readonly MetaItemData[];
  orientation?: "row" | "stack";
  className?: string;
};

export function MetaList({ items, orientation = "row", className }: MetaListProps) {
  return (
    <dl
      className={cn(
        orientation === "row" ? "flex flex-wrap gap-2xl" : "flex flex-col gap-4",
        className,
      )}
    >
      {items.map((item) => (
        <MetaItem key={`${item.label}-${item.value}`} label={item.label} value={item.value} />
      ))}
    </dl>
  );
}

export function MetaItem({ label, value }: MetaItemData) {
  return (
    <div className="flex flex-col gap-3xs">
      <dt className="text-label text-subtle">{label}</dt>
      <dd className="text-ui text-fg-default">{value}</dd>
      <div className="mt-xs border-t border-line-default" aria-hidden="true" />
    </div>
  );
}
