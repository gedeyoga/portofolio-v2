import type { ArticleBlock } from "@/lib/content/schema";

const WORDS_PER_MINUTE = 200;

function blockText(block: ArticleBlock): string {
  switch (block.type) {
    case "paragraph":
    case "heading":
    case "quote":
      return block.text;
    case "list":
      return block.items.join(" ");
    case "callout":
      return [block.title, block.text].filter(Boolean).join(" ");
    case "image":
    case "divider":
      return "";
  }
}

export function countWords(body: readonly ArticleBlock[]): number {
  return body.map(blockText).join(" ").split(/\s+/).filter(Boolean).length;
}

/** 200 wpm, dibulatkan ke atas; tidak pernah 0 menit. */
export function readingTime(body: readonly ArticleBlock[]): number {
  return Math.max(1, Math.ceil(countWords(body) / WORDS_PER_MINUTE));
}
