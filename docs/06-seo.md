# 06 — SEO Strategy

SEO di sini bukan "tambah meta description". Ini bagian dari arsitektur: URL, rendering,
struktur heading, data terstruktur, kecepatan, dan kualitas konten harus konsisten.

## Prinsip

1. **Satu URL, satu halaman, satu maksud.** Tidak ada duplikasi konten.
2. **Server-rendered.** Konten utama ada di HTML awal; tidak menunggu JavaScript.
3. **Metadata dari data.** Title/description/OG berasal dari content layer, bukan hardcoded di page.
4. **Structured data yang jujur.** Hanya menandai hal yang benar-benar ada di halaman.
5. **Kecepatan adalah SEO.** Core Web Vitals masuk definition of done.
6. **Tidak ada taktik murahan.** Tanpa keyword stuffing, hidden text, doorway page, atau AI-spam.
7. **Form bukan konten.** `/contact` tetap diindeks sebagai halaman kontak; form stub tidak dianggap
   fitur fungsional di structured data.

## Fondasi teknis

`src/app/layout.tsx`:

```ts
export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: {
    default: "Gede Yoga — Fullstack developer in Bali",
    template: "%s — Gede Yoga",
  },
  description: site.description,
  applicationName: "Gede Yoga",
  authors: [{ name: profile.fullName, url: site.url }],
  creator: profile.fullName,
  publisher: profile.fullName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Gede Yoga",
    url: site.url,
  },
  twitter: { card: "summary_large_image", creator: "@gedeyoga" },
  robots: { index: true, follow: true },
  icons: { icon: ["/favicon.ico", "/icon.png"], apple: "/apple-icon.png" },
  formatDetection: { telephone: false, address: false, email: false },
};
```

Aturan:

- `metadataBase` wajib, agar semua URL relatif menjadi absolut.
- Template title hanya di root; halaman anak mengisi `title` tanpa brand.
- Halaman yang butuh title persis memakai `title: { absolute: "..." }` (home).
- `canonical` selalu path absolut-relatif (`/blog/slug`), bukan URL penuh duplikat.
- `robots` default index/follow; `noindex` hanya untuk draft/preview.
- `lang="en"` di `<html>`; tidak ada hreflang karena satu locale.
- Tidak memakai `keywords` meta (diabaikan mesin pencari modern).

## Metadata per halaman

| Route | Title (tanpa brand) | Description | OG image |
| --- | --- | --- | --- |
| `/` | `Fullstack developer in Bali` (absolute: `Gede Yoga — Fullstack developer in Bali`) | `I'm Gede Yoga, a web developer in Bali. I build fast, accessible products for property and hospitality teams.` | default |
| `/about` | `About` | `Fullstack developer in Bali, building software that has to work on a normal Tuesday. Currently at Balimmo.` | portrait crop |
| `/work/[slug]` | `{project.title} — Selected work` | `project.seo.description` | dynamic project |
| `/experience/[slug]` | `{company}, {role} — Experience` | `experience.seo.description` | dynamic experience |
| `/blog` | `Notes on building software` | `Short pieces about data models, interface states, and the parts of shipping software that don't fit in a case study. Written while building, not after.` | default journal |
| `/blog/[slug]` | `{article.title}` | `article.seo.description` (fallback `dek`) | dynamic article |
| `/contact` | `Contact` | `Let's build something worth keeping. Available for select projects in Bali.` | default |

Implementasi:

```ts
// src/app/work/[slug]/page.tsx
export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Not found", robots: { index: false, follow: false } };

  return {
    title: `${project.title} — Selected work`,
    description: project.seo.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      type: "article",
      title: project.seo.title,
      description: project.seo.description,
      url: `/work/${project.slug}`,
      images: [{ url: `/work/${project.slug}/opengraph-image`, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}
```

- Panggil accessor yang sama di `page.tsx` dan `generateMetadata`; React `cache()` mencegah fetch ganda.
- Jangan membuat description dari paragraf panjang tanpa dipotong; gunakan field `seo.description`
  yang sudah divalidasi 50–160 karakter.
- Jika `project.seo.noindex`, hormati dan jangan masukkan ke sitemap.

## Open Graph & Twitter

- Ukuran 1200×630, `contentType: "image/png"`, teks aman di 80% area tengah.
- Fallback statis sudah tersedia: `public/og-default.png` (dan `.jpg`, 47 KB). Dipakai selama route
  dinamis belum siap — isinya crop Hero FigCraft, ganti setelah konten nyata.
- Root: `src/app/opengraph-image.tsx` (statis) — wordmark, headline, label `PORTFOLIO — 2026`.
- Artikel: `blog/[slug]/opengraph-image.tsx` — judul, kategori, tanggal, wordmark.
- Project: `work/[slug]/opengraph-image.tsx` — judul, client/year, cover sebagai latar gelap.
- Gunakan `ImageResponse` dari `next/og`; tanpa fetch runtime. Font dimuat dari `public/fonts`
  atau fallback sans bawaan. Jangan memakai gambar eksternal yang bisa gagal saat build.
- Teks OG maksimum 2 baris judul; potong dengan `line-clamp` manual (hitung karakter) agar tidak meluber.
- `alt` deskriptif di export `alt` (wajib).
- `twitter:card = summary_large_image`; tidak perlu akun jika belum ada — hapus `creator` bila kosong.

## Structured data (JSON-LD)

Implementasi: `src/lib/seo/json-ld.ts`, dirender sekali per halaman di `<script type="application/ld+json">`.
Sanitasi wajib:

```ts
const safe = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");
```

### Person + WebSite (root layout, semua halaman)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://gedeyoga.com/#person",
      "name": "Gede Yoga Permana Putra",
      "jobTitle": "Fullstack Developer",
      "url": "https://gedeyoga.com",
      "image": "https://gedeyoga.com/images/portrait-gede-yoga.webp",
      "email": "mailto:igdyogapermana@gmail.com",
      "address": { "@type": "PostalAddress", "addressLocality": "Bali", "addressCountry": "ID" },
      "sameAs": ["https://www.linkedin.com/in/...", "https://github.com/..."],
      "knowsAbout": ["Next.js", "TypeScript", "Laravel", "PostgreSQL", "Design systems"]
    },
    {
      "@type": "WebSite",
      "@id": "https://gedeyoga.com/#website",
      "url": "https://gedeyoga.com",
      "name": "Gede Yoga",
      "inLanguage": "en",
      "publisher": { "@id": "https://gedeyoga.com/#person" },
      "potentialAction": {
        "@type": "SearchAction",
        "target": "https://gedeyoga.com/blog?q={search_term_string}",
        "query-input": "required name=search_term_string"
      }
    }
  ]
}
```

### BlogPosting (article)

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "mainEntityOfPage": { "@type": "WebPage", "@id": "https://gedeyoga.com/blog/calendar-data-is-harder-than-it-looks" },
  "headline": "Calendar data is harder than it looks",
  "description": "Five booking channels, ten villas, one source of truth. Notes from rebuilding availability for a villa management system.",
  "image": ["https://gedeyoga.com/og/calendar-data.png"],
  "datePublished": "2026-02-12T00:00:00.000Z",
  "dateModified": "2026-02-12T00:00:00.000Z",
  "author": { "@type": "Person", "@id": "https://gedeyoga.com/#person" },
  "publisher": { "@type": "Organization", "name": "Gede Yoga", "logo": { "@type": "ImageObject", "url": "https://gedeyoga.com/images/logo.png" } },
  "articleSection": "Engineering",
  "keywords": ["Engineering", "Data"],
  "inLanguage": "en",
  "wordCount": 1520,
  "timeRequired": "PT7M"
}
```

Aturan:

- `dateModified` wajib; fallback ke `publishedAt`.
- `wordCount` dihitung dari body (bukan fabricate).
- `articleSection` = `categoryLabel`.
- Jangan menandai `FAQPage` atau `HowTo` jika tidak ada di halaman.

### CreativeWork (project)

```json
{
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "name": "Balimmo",
  "description": "A booking and operations platform for villa teams in Bali, rebuilt around availability, speed, and trust.",
  "url": "https://gedeyoga.com/work/balimmo",
  "image": "https://gedeyoga.com/og/balimmo.png",
  "creator": { "@type": "Person", "@id": "https://gedeyoga.com/#person" },
  "dateCreated": "2025-01-01",
  "keywords": ["Property", "Hospitality", "Booking"],
  "inLanguage": "en"
}
```

### BreadcrumbList

- Project: `Home > Selected work > {title}` (item 2 → `/#work`).
- Article: `Home > Journal > {title}`.
- About: `Home > About`.
- Contact: `Home > Contact`.
- Experience: `Home > Experience > {company}` (item 2 → `/#experience`).

### ProfilePage (about)

`ProfilePage` + `Person` + `BreadcrumbList`. Jangan menandai halaman about sebagai `AboutPage` jika
kontennya lebih personal daripada organisasi.

### Validasi

- Rich Results Test untuk: Article, Breadcrumb, Person.
- Schema Markup Validator untuk graph lengkap.
- Simpan contoh output di PR deskripsi saat menambah tipe baru.

## Sitemap

`src/app/sitemap.ts`:

```ts
import type { MetadataRoute } from "next";
import { getArticles, getExperiences, getProjects } from "@/lib/content";
import { absoluteUrl } from "@/lib/utils/absolute-url";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, experiences, articles] = await Promise.all([
    getProjects(),
    getExperiences(),
    getArticles(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.8 },
    { url: absoluteUrl("/blog"), changeFrequency: "weekly", priority: 0.8 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.6 },
  ];

  return [
    ...staticRoutes,
    ...projects.map((p) => ({
      url: absoluteUrl(`/work/${p.slug}`),
      lastModified: p.updatedAt,
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
    ...experiences.map((e) => ({
      url: absoluteUrl(`/experience/${e.slug}`),
      lastModified: e.updatedAt,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...articles.map((a) => ({
      url: absoluteUrl(`/blog/${a.slug}`),
      lastModified: a.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
```

- Jangan masukkan draft, 404, atau URL filter (`?q=`).
- `lastModified` dari `updatedAt`, bukan waktu build.
- Sitemap harus < 50.000 URL; jika lebih, pakai `generateSitemaps`.

## Robots

```ts
// src/app/robots.ts
import type { MetadataRoute } from "next";
import { env } from "@/config/env";

export default function robots(): MetadataRoute.Robots {
  const base = env.NEXT_PUBLIC_SITE_URL;
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/preview/"],
      },
    ],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
```

- Jangan memblokir aset CSS/JS/gambar.
- Lingkungan staging wajib `noindex` lewat header `X-Robots-Tag` atau `robots` meta, bukan `robots.txt`
  saja (agar tidak ada halaman staging yang terindeks).

## RSS

`src/app/rss.xml/route.ts`:

- `Content-Type: application/rss+xml; charset=utf-8`.
- 20 artikel terbaru, `<title>`, `<link>`, `<guid isPermaLink="true">`, `<pubDate>` RFC 822,
  `<description>` = dek, `<category>`.
- `<atom:link rel="self">` ke `/rss.xml`.
- Cache: `s-maxage=3600, stale-while-revalidate=86400`.
- Tautkan RSS di footer atau `<link rel="alternate" type="application/rss+xml">` di layout.

## Aturan URL & konten

- Slug: `lowercase-kebab-case`, 3–60 karakter, deskriptif (`calendar-data-is-harder-than-it-looks`).
- Tanpa tanggal di URL artikel (konten evergreen).
- Tanpa trailing slash; konsisten di canonical dan internal link.
- Query `?q=` dan `?category=` tidak masuk sitemap; canonical tetap `/blog`.
- Redirect 301 untuk slug lama disimpan di `next.config.ts` (`redirects()`), bukan di komponen.
- Internal link memakai `next/link`; anchor teks deskriptif, bukan "click here".
- Setiap halaman punya tepat satu `<h1>`; h2 untuk section; h3 untuk sub-item.
- Paragraf artikel 40–90 kata; tidak ada dinding teks.
- Setiap gambar punya alt yang menjelaskan isi, bukan nama file.
- Jangan menaruh konten penting di gambar saja.
- Jangan membuat halaman tipis hanya untuk menargetkan keyword.

## Core Web Vitals & budget

| Metrik | Target | Cara |
| --- | --- | --- |
| LCP | < 2.0 s | hero `priority`, AVIF/WebP, preload font, server HTML |
| CLS | < 0.05 | `width`/`height` wajib, `aspect-ratio`, `font-display: swap` + metric fallback |
| INP | < 200 ms | client kecil, tanpa library animasi |
| TTFB | < 0.8 s | static/ISR, CDN |
| JS first load | < 120 KB gzip | RSC, no UI kit |
| CSS | < 30 KB | Tailwind purge + token |
| Font | ≤ 3 family / 6 file | `next/font`, subset latin |

Teknis:

- `next/image` untuk semua gambar; `priority` hanya 1–2 per halaman.
- Jangan memuat gambar 1440px untuk thumbnail 180px; `sizes` wajib.
- Jangan memakai `useEffect` untuk data.
- `next/font` dengan `display: "swap"` dan `adjustFontFallback: true`.
- Tidak ada polyfill berat; target browser modern (`last 2 versions`, Safari ≥ 16).
- Analitik ringan, `defer`, tanpa cookie pihak ketiga.

## Aksesibilitas = SEO

- Heading hierarkis, landmark (`header`, `nav`, `main`, `footer`), skip link.
- Teks link jelas di luar konteks.
- Kontras memenuhi AA.
- `lang` benar.
- Fokus terlihat; menu mobile bisa ditutup dengan keyboard.
- ARIA tidak berlebihan; elemen semantik lebih baik.

## Monitoring & validasi

| Alat | Kapan |
| --- | --- |
| `next build` + typecheck | setiap PR |
| Lighthouse CI (mobile) | setiap PR / merge |
| Playwright + axe | setiap PR |
| Rich Results Test | saat menambah tipe JSON-LD |
| Google Search Console | setelah launch; cek Coverage & Enhancements |
| Plausible | setelah launch; CTR & halaman populer |
| Screaming Frog (opsional) | quarterly; cek 404, canonical, duplicate title |

## Checklist launch SEO

- [ ] Semua route punya title unik ≤ 60 karakter dan description 50–160 karakter.
- [ ] Canonical benar dan self-referencing.
- [ ] OG image 1200×630 tampil di validator (Twitter/Facebook/LinkedIn).
- [ ] `sitemap.xml` berisi semua halaman publik, tanpa draft.
- [ ] `robots.txt` benar; staging `noindex`.
- [ ] JSON-LD valid (Person, WebSite, BlogPosting, CreativeWork, Breadcrumb).
- [ ] Satu `<h1>` per halaman; tidak ada heading kosong.
- [ ] Semua gambar punya alt; tidak ada `alt="image"`.
- [ ] URL tanpa parameter aneh; redirect slug lama berfungsi.
- [ ] RSS valid (W3C feed validator).
- [ ] 404 mengembalikan status 404, bukan 200.
- [ ] Lighthouse mobile ≥ 95 performance, 100 SEO.
- [ ] Search Console property terverifikasi; sitemap disubmit.
