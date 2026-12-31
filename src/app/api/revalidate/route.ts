import { revalidateTag } from "next/cache";
import { z } from "zod";

import { env } from "@/config/env";
import { slugSchema } from "@/lib/content/schema";

const bodySchema = z.object({ tags: z.array(z.string()).min(1).max(20) });
const staticTags = new Set(["site", "profile", "projects", "experiences", "articles"]);

function isValidTag(tag: string): boolean {
  if (staticTags.has(tag)) return true;

  const [prefix, slug] = tag.split(":");
  return (
    (prefix === "project" || prefix === "article") &&
    typeof slug === "string" &&
    slugSchema.safeParse(slug).success
  );
}

/** Webhook content layer: secret + allowlist tag. Tidak menerima path arbitrer. */
export async function POST(request: Request) {
  if (
    !env.REVALIDATE_SECRET ||
    request.headers.get("x-revalidate-secret") !== env.REVALIDATE_SECRET
  ) {
    return new Response("Unauthorized", { status: 401 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return Response.json({ error: "Invalid body" }, { status: 400 });
  }

  const invalid = parsed.data.tags.filter((tag) => !isValidTag(tag));
  if (invalid.length > 0) {
    return Response.json({ error: "Invalid tags", tags: invalid }, { status: 400 });
  }

  parsed.data.tags.forEach((tag) => revalidateTag(tag, "max"));

  return Response.json({ revalidated: true, tags: parsed.data.tags });
}
