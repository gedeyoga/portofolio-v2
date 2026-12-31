import { serializeJsonLd } from "@/lib/seo/json-ld";

/** Render JSON-LD sekali per halaman. String sudah disanitasi di builder. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
