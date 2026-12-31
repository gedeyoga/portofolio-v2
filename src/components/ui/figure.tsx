import Image from "next/image";

import type { Image as ContentImage } from "@/lib/content/schema";
import { cn } from "@/lib/utils/cn";

const ratios = {
  portrait: "aspect-[35/33]",
  cover: "aspect-[5/3]",
  wide: "aspect-[36/14]",
  square: "aspect-square",
} as const;

export type FigureProps = {
  image: ContentImage;
  ratio: keyof typeof ratios;
  priority?: boolean;
  sizes?: string;
  figure?: string;
  note?: string;
  className?: string;
};

export function Figure({
  image,
  ratio,
  priority = false,
  sizes = "100vw",
  figure,
  note,
  className,
}: FigureProps) {
  const caption = figure ?? image.caption;

  return (
    <figure className={cn("w-full", className)}>
      <div
        className={cn("motion-surface relative w-full overflow-hidden bg-raised", ratios[ratio])}
      >
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          priority={priority}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      {(caption || note) && (
        <figcaption className="text-label-sm mt-sm flex flex-wrap items-start justify-between gap-sm text-subtle">
          {caption && <span>{caption}</span>}
          {note && <span>{note}</span>}
        </figcaption>
      )}
    </figure>
  );
}
