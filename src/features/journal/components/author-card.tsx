import Image from "next/image";

import { Label } from "@/components/ui/label";
import type { Author } from "@/lib/content/schema";

export function AuthorCard({ author }: { author: Author }) {
  return (
    <div className="flex flex-col gap-5 border-t border-line-default pt-8 md:flex-row md:items-start">
      <Image
        src={author.avatar.src}
        alt={author.avatar.alt}
        width={56}
        height={56}
        className="size-14 object-cover"
      />
      <div className="flex flex-col gap-3">
        <Label>Written by {author.name}</Label>
        <p className="text-body-sm max-w-prose text-muted">{author.bio}</p>
        <a
          href={`mailto:${author.email}`}
          className="text-ui text-accent underline-offset-4 hover:underline"
        >
          {author.email}
        </a>
      </div>
    </div>
  );
}
