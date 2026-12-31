import type { StackItem } from "@/lib/content/schema";

export function StackTable({ items }: { items: readonly StackItem[] }) {
  return (
    <div className="flex flex-col">
      {items.map((item) => (
        <div
          key={item.label}
          className="grid gap-3 border-t border-line-default py-5 md:grid-cols-12 md:gap-6"
        >
          <span className="text-label text-subtle md:col-span-3">{item.label}</span>
          <span className="text-ui text-fg-default md:col-span-5">{item.value}</span>
          <span className="text-body-sm text-muted md:col-span-4">{item.note}</span>
        </div>
      ))}
    </div>
  );
}
