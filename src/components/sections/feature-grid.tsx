import type { Highlight } from "@/lib/content/schema";

import { Label } from "@/components/ui/label";

export type FeatureGridProps = {
  items: readonly Highlight[];
  columns?: 2 | 3;
  label?: string;
  meta?: string;
};

export function FeatureGrid({ items, columns = 3, label, meta }: FeatureGridProps) {
  return (
    <div className="flex flex-col gap-8">
      {(label || meta) && (
        <div className="flex flex-wrap items-end justify-between gap-4">
          {label && <Label tone="accent">{label}</Label>}
          {meta && <Label>{meta}</Label>}
        </div>
      )}
      <div
        className={
          columns === 2
            ? "grid gap-8 md:grid-cols-2 lg:gap-2xl"
            : "grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-2xl"
        }
      >
        {items.map((item, index) => (
          <div key={item.title} className="flex flex-col gap-sm border-t border-line-default pt-5">
            <span className="text-label text-subtle">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="text-card-title text-fg-default">{item.title}</h3>
            <p className="text-body-sm text-muted">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
