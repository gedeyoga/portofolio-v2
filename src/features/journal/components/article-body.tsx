import { Figure } from "@/components/ui/figure";
import { Prose } from "@/components/ui/prose";
import type { ArticleBlock } from "@/lib/content/schema";
import { slugifyHeading } from "@/lib/utils/slugify-heading";

function Block({ block }: { block: ArticleBlock }) {
  switch (block.type) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "heading":
      return <h2 id={slugifyHeading(block.text)}>{block.text}</h2>;
    case "quote":
      return (
        <blockquote>
          <p>{block.text}</p>
          {block.cite && <cite>{block.cite}</cite>}
        </blockquote>
      );
    case "list": {
      const items = block.items.map((item) => <li key={item}>{item}</li>);
      return block.ordered ? <ol>{items}</ol> : <ul>{items}</ul>;
    }
    case "image":
      return (
        <Figure
          image={block.image}
          ratio="wide"
          figure={block.figure}
          note={block.note}
          sizes="(min-width: 768px) 700px, 100vw"
        />
      );
    case "callout":
      return (
        <aside>
          {block.title && <h3>{block.title}</h3>}
          <p>{block.text}</p>
        </aside>
      );
    case "divider":
      return <hr />;
  }
}

export function ArticleBody({ blocks }: { blocks: readonly ArticleBlock[] }) {
  return (
    <Prose>
      {blocks.map((block) => (
        <Block key={block.id} block={block} />
      ))}
    </Prose>
  );
}
