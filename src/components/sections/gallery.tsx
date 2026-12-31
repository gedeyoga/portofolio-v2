import { Figure } from "@/components/ui/figure";
import type { GalleryItem } from "@/lib/content/schema";

export type GalleryProps = {
  items: readonly GalleryItem[];
  layout?: "duo" | "full" | "trio";
};

export function Gallery({ items, layout = "trio" }: GalleryProps) {
  if (items.length === 0) return null;

  if (layout === "full") {
    return (
      <div className="flex flex-col gap-8">
        {items.map((item) => (
          <Figure
            key={item.figure}
            image={item.image}
            ratio="wide"
            figure={item.figure}
            note={item.note}
            sizes="100vw"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {items.map((item, index) => (
        <Figure
          key={item.figure}
          image={item.image}
          ratio="cover"
          figure={item.figure}
          note={item.note}
          sizes={layout === "duo" ? "(min-width: 768px) 50vw, 100vw" : "100vw"}
          className={layout === "trio" && index === items.length - 1 ? "md:col-span-2" : undefined}
        />
      ))}
    </div>
  );
}
