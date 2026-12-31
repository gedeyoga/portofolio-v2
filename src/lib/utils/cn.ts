import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Kelas tipografi didefinisikan sebagai CSS biasa di typography.css, bukan
 * utility Tailwind. tanpaconfigurasi ini twMerge mengira `text-label` adalah
 * warna dan membuangnya saat digabung dengan `text-subtle`.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [
        {
          text: [
            "display-xl",
            "display-lg",
            "display-md",
            "display-sm",
            "page-title",
            "article-title",
            "card-title",
            "lead",
            "body",
            "body-sm",
            "caption",
            "ui",
            "wordmark",
            "label",
            "label-sm",
          ],
        },
      ],
    },
  },
});

/** Gabung class Tailwind tanpa konflik. Semua varian komponen memakai ini. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
