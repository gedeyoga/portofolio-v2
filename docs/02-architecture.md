# 02 — Architecture

## Stack

| Layer | Pilihan | Alasan |
| --- | --- | --- |
| Framework | Next.js 16.4.6 (App Router) | RSC, metadata API, image/font optimization, ISR |
| UI | React 19.3.1 | Server Components, `useActionState` bila perlu form |
| Language | TypeScript 5.x, `strict: true` | Kontrak data & refactor aman |
| Styling | Tailwind CSS 4.3.5 | Token-first, tidak ada CSS runtime |
| Variants | `class-variance-authority` + `clsx` + `tailwind-merge` | Varian komponen eksplisit, class conflict aman |
| Validation | Zod | Validasi fixtures & respons API di runtime |
| Icons | Tidak ada library ikon | Desain memakai glyph `↗ ↓ →`; bundle tetap kecil |
| Testing | Vitest + Testing Library, Playwright, axe | Unit cepat, e2e nyata, a11y otomatis |
| Package manager | pnpm 11.25.0 | Lockfile ketat, disk efisien |

**Tidak dipakai (sengaja):** UI kit besar, CSS-in-JS, state manager global, animation library,
moment.js, axios, CMS client. Tambahkan hanya jika ada kebutuhan yang tidak bisa diselesaikan
dengan platform.

## Struktur folder

```
portofolio-v2/
├─ AGENTS.md
├─ docs/
├─ public/
│  ├─ images/                     # aset dari FigCraft (webp 1x + @2x) + README.md
│  ├─ fonts/                      # woff2 self-host + lisensi + README.md
│  ├─ icon.png / apple-icon.png / favicon.ico
│  ├─ og-default.png|jpg
│  └─ cv/gede-yoga-cv.pdf         # opsional, hanya bila CV dipublikasikan
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx               # html, fonts, theme script, header/footer
│  │  ├─ page.tsx                 # landing
│  │  ├─ globals.css              # Tailwind entry + imports token
│  │  ├─ not-found.tsx
│  │  ├─ error.tsx
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  ├─ rss.xml/route.ts
│  │  ├─ opengraph-image.tsx      # OG default
│  │  ├─ api/revalidate/route.ts  # webhook, secret-protected
│  │  ├─ work/[slug]/page.tsx
│  │  ├─ work/[slug]/opengraph-image.tsx
│  │  ├─ experience/[slug]/page.tsx
│  │  ├─ about/page.tsx
│  │  ├─ contact/page.tsx          # form (stub), ADR-0004
│  │  └─ blog/
│  │     ├─ page.tsx
│  │     └─ [slug]/
│  │        ├─ page.tsx
│  │        └─ opengraph-image.tsx
│  ├─ components/
│  │  ├─ ui/                      # primitives, tanpa domain
│  │  │  ├─ container.tsx
│  │  │  ├─ section.tsx
│  │  │  ├─ section-intro.tsx
│  │  │  ├─ label.tsx
│  │  │  ├─ rule.tsx
│  │  │  ├─ action-link.tsx
│  │  │  ├─ meta-list.tsx
│  │  │  ├─ figure.tsx
│  │  │  ├─ prose.tsx
│  │  │  ├─ tag.tsx
│  │  │  └─ arrow.tsx
│  │  ├─ layout/
│  │  │  ├─ site-header.tsx
│  │  │  ├─ primary-nav.tsx
│  │  │  ├─ mobile-menu.tsx        # client
│  │  │  ├─ theme-toggle.tsx       # client
│  │  │  ├─ site-footer.tsx
│  │  │  └─ footer-cta.tsx
│  │  └─ sections/
│  │     ├─ page-header.tsx        # varian: project | experience | article | blog | about
│  │     ├─ section-heading.tsx    # label + judul + meta kanan
│  │     ├─ project-row.tsx
│  │     ├─ experience-row.tsx
│  │     ├─ journal-card.tsx
│  │     ├─ feature-grid.tsx
│  │     ├─ stack-table.tsx
│  │     ├─ gallery.tsx
│  │     └─ next-up.tsx
│  ├─ features/
│  │  ├─ profile/
│  │  │  ├─ queries.ts
│  │  │  └─ components/{hero.tsx,about-teaser.tsx,about-body.tsx,principles.tsx}
│  │  ├─ work/
│  │  │  ├─ queries.ts
│  │  │  └─ components/{project-detail.tsx,work-section.tsx}
│  │  ├─ experience/
│  │  │  ├─ queries.ts
│  │  │  └─ components/{experience-detail.tsx,experience-section.tsx}
│  │  ├─ journal/
│  │  │  ├─ queries.ts
│  │  │  └─ components/{journal-section.tsx,blog-tools.tsx,article-body.tsx,author-card.tsx}
│  │  └─ contact/
│  │     ├─ actions.ts              # Server Action (stub)
│  │     ├─ schema.ts               # Zod form
│  │     └─ components/contact-form.tsx  # client
│  ├─ lib/
│  │  ├─ content/
│  │  │  ├─ schema.ts             # SATU sumber tipe konten (Zod)
│  │  │  ├─ source.ts             # interface ContentSource + factory
│  │  │  ├─ mock-source.ts
│  │  │  ├─ http-source.ts
│  │  │  └─ index.ts              # server-only accessors + cache tags
│  │  ├─ seo/
│  │  │  ├─ metadata.ts
│  │  │  ├─ json-ld.ts
│  │  │  └─ og.tsx
│  │  └─ utils/{cn.ts,format-date.ts,reading-time.ts,absolute-url.ts}
│  ├─ content/                    # fixtures (dummy), bukan komponen
│  │  ├─ profile.ts
│  │  ├─ projects.ts
│  │  ├─ experiences.ts
│  │  ├─ articles.ts
│  │  └─ site.ts
│  ├─ config/
│  │  ├─ site.ts
│  │  ├─ routes.ts
│  │  ├─ nav.ts
│  │  ├─ copy.ts                   # label statis berulang
│  │  └─ env.ts                   # validasi env (server-only)
│  └─ styles/
│     ├─ tokens.css               # hasil FigCraft
│     └─ typography.css
└─ tests/
   ├─ unit/
   └─ e2e/
```

## Aturan dependensi

```
app  ──▶ features ──▶ components ──▶ lib ──▶ config
 │            │            │           │
 └────────────┴────────────┴───────────┘
              (boleh memakai config & lib utils)
```

`/contact` memakai `features/contact` (form + schema lokal) dan `components/ui` untuk input/label;
tidak perlu menambah layer baru.

Aturan keras:

1. `components/ui` **tidak boleh** mengimpor `features`, `content`, atau `app`.
2. `components/*` **tidak boleh** mengimpor `features/*`. Komposisi domain terjadi di `features` atau `app`.
3. `features/*` **tidak boleh** saling mengimpor. Jika butuh, pindahkan ke `components` atau `lib`.
4. `lib/*` **tidak boleh** mengimpor komponen. Primitive server seperti `cache` dari React dan
   `next/og` (khusus `lib/seo/og.tsx`) diizinkan.
5. `app/*` hanya berisi routing, metadata, dan komposisi. Tidak ada markup section panjang di `page.tsx`.
6. Hanya `lib/content/*` yang boleh tahu dari mana data berasal (mock/HTTP).
7. Hanya `config/*` yang boleh membaca `process.env` (kecuali `NEXT_PUBLIC_SITE_URL` lewat helper).
8. Tidak ada import `server-only` di file yang dipakai komponen client.

Enforce dengan `eslint-plugin-boundaries` (lihat `08-quality-and-workflow.md`).

## Content layer (inti "single source of truth")

```
app / features
     │  getProjects(), getProjectBySlug(), getArticles(), ...
     ▼
lib/content/index.ts        → cache(), tag, revalidate
     ▼
ContentSource (interface)
     ├── MockSource   → src/content/*.ts  (sekarang)
     └── HttpSource   → CONTENT_API_URL   (nanti)
     ▼
schema.ts (Zod)  → parse → tipe domain
```

Prinsip:

- **Satu skema** (`schema.ts`) menentukan bentuk data. Tipe TypeScript di-infer dari Zod:
  `export type Project = z.infer<typeof projectSchema>`.
- UI **hanya** melihat tipe domain, bukan DTO API. Mapping DTO → domain dilakukan di `http-source.ts`.
- Semua data divalidasi di runtime. Data invalid = error yang jelas, bukan `undefined` di JSX.
- Komponen tidak pernah memanggil `fetch` langsung.
- Selector turunan (mis. "3 project terbaru") adalah fungsi murni di `queries.ts`, bukan filter di JSX.
- Fixtures dan respons API memakai skema yang sama. Menambah field = ubah skema + fixture + sumber HTTP.
- `config/site.ts` hanya berisi identitas teknis (URL, nama, title template). Footer/site metadata
  berasal dari `content/site.ts`. Nav **selalu** dari `config/nav.ts` — jangan menduplikasinya di site config.

Detail kontrak ada di [`05-data-contracts.md`](./05-data-contracts.md).

## Rendering & caching

| Route | Strategi | Revalidate | Catatan |
| --- | --- | --- | --- |
| `/` | Static + ISR | 300 s | 3 project, 3 experience, 3 artikel terbaru |
| `/work/[slug]` | `generateStaticParams` + ISR | 300 s | `notFound()` bila slug tidak ada |
| `/experience/[slug]` | `generateStaticParams` + ISR | 300 s | idem |
| `/about` | Static + ISR | 3600 s | profil jarang berubah |
| `/blog` | Static shell | 300 s | filter/search client-side, data dikirim sekali |
| `/blog/[slug]` | `generateStaticParams` + ISR | 300 s | body dirender di server |
| `/sitemap.xml` | Generated | 3600 s | dari content layer |
| `/rss.xml` | Route handler | 3600 s | 20 artikel terbaru |
| `/opengraph-image` | Static | — | default |
| `/[slug]/opengraph-image` | Generated | — | per article/project |
| `/api/revalidate` | Dynamic | — | POST + secret, `revalidateTag` |

- Gunakan `fetch(url, { next: { revalidate, tags } })` di `HttpSource`.
- Tag: `profile`, `projects`, `project:<slug>`, `experiences`, `experience:<slug>`, `articles`, `article:<slug>`.
- Webhook memanggil `revalidateTag("projects", "max")` dsb. (Next 16 mewajibkan argumen
  `cacheLife` profil; bentuk satu argumen sudah deprecated.) Jangan `revalidatePath('/')` untuk semua hal.
- `cache()` dari React membungkus accessor agar satu request tidak fetch data yang sama berkali-kali.
- Jangan memakai `noStore()` kecuali benar-benar dinamis (webhook, preview).
- `generateStaticParams` memakai daftar slug dari content layer; jika API gagal saat build, build harus tetap
  bisa jalan dengan fallback fixture? **Tidak.** Build gagal lebih baik daripada situs setengah kosong.
  Untuk operator: sediakan `CONTENT_SOURCE=mock` sebagai fallback darurat di CI.

Next.js 16: `params` dan `searchParams` adalah `Promise`. Selalu `await params` di page/metadata.

## Server vs client

Default: **Server Component**. `"use client"` hanya di daun interaktif:

| Komponen | Kenapa client |
| --- | --- |
| `theme-toggle` | membaca/menulis localStorage |
| `mobile-menu` | state buka/tutup, focus trap, Escape |
| `blog-tools` | input pencarian + filter kategori |
| `contact-form` | state form, `useActionState`, feedback inline |
| `error.tsx` | `reset()` |

Yang **tidak boleh** jadi client: seluruh page, header desktop, footer, article body, project detail.
Jangan mengirim data besar ke client hanya untuk filter; kirim field yang dibutuhkan (slug, title, dek,
category, date, image, reading time).

## Tema (light/dark)

- Token warna berada di `:root` (Light) dan `[data-color="Dark"]` (Dark).
- `data-color` dipasang di `<html>` oleh inline script kecil di `<head>` **sebelum paint**:

```ts
// src/app/layout.tsx (inline, stringified)
const themeScript = `
  try {
    const stored = localStorage.getItem('theme');
    const dark = stored ? stored === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.dataset.color = dark ? 'Dark' : 'Light';
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
  } catch {}
`;
```

- Tidak memakai cookie → halaman tetap static, tidak ada flash.
- Toggle menulis `localStorage.theme` dan mengubah `data-color`. Nilai awal dibaca setelah mount
  (hindari hydration mismatch dengan `suppressHydrationWarning` di `<html>`).
- Tidak memakai `dark:` Tailwind. Semua warna lewat variabel semantik (`bg-bg-default`, `text-fg-default`, dst).
- `color-scheme` wajib di-set agar scrollbar & form control ikut tema.

## Font

Desain memakai Palatino Linotype (display), Consolas (mono), dan Inter (UI) — dua di antaranya
proprietary dan tidak boleh di-self-host publik. Untuk publik dipakai padanan berlisensi terbuka,
di-self-host sebagai `.woff2` dan dimuat lewat `next/font/local` (ADR-0002, `public/fonts/README.md`):

| Peran | Font | Berat | Variabel | Fallback |
| --- | --- | --- | --- | --- |
| Display / serif | TeX Gyre Pagella | 400, 700, 400 italic | `--font-serif` | Palatino, Georgia, serif |
| UI / sans | Inter | 400, 500, 600 | `--font-sans` | system-ui, Segoe UI, sans-serif |
| Label / mono | Inconsolata | 400, 700 | `--font-mono` | ui-monospace, Menlo, monospace |

- `src/app/fonts.ts` mengekspor `serif`, `sans`, `mono`; variabel dipasang di `<html>`.
- `display: 'swap'`, `fallback` wajib, `preload: false` untuk multi-file family.
- Preload manual hanya `Pagella-bold.woff2` + `Inter-Regular.woff2` via `<link rel="preload">`
  dengan `crossOrigin=""`.
- Sudah di-subset (Latin + panah, `·`, `©`, em dash); total ±460 KB. Jangan menambah weight yang
  tidak dipakai.
- Ukuran & tracking dari token, bukan per komponen. Wrap headline diperiksa ulang terhadap desain
  karena metrik Pagella sedikit berbeda dari Palatino Linotype.
- Jangan memakai `next/font/google` atau CDN font pihak ketiga.

## Gambar

- `next/image` untuk semua gambar konten. `width`/`height` wajib di skema.
- Aset lokal sudah tersedia di `public/images/` (hasil export FigCraft, webp 1x + `@2x`).
  Pakai pola `<Image src="/images/thumb-01.webp" width={350} height={210} />` + `@2x` lewat
  `srcSet` bila perlu; nama file & rasio **tetap** saat diganti foto asli.
- `sizes` sesuai layout: hero `100vw`, figure 320px `320px`, card `(min-width:1024px) 432px, 100vw`.
- `priority` hanya untuk gambar LCP (portrait hero landing, cover project/article).
- `remotePatterns` di `next.config.ts` dibatasi ke host API/CDN. Jangan `hostname: '**'`.
- Alt text wajib dan bermakna; gambar dekoratif `alt=""` + `aria-hidden`.
- `placeholder="blur"` bila API menyediakan `blurDataURL`; jika tidak, jangan memalsukan blur.
- Caption memakai `<figcaption>` lewat komponen `Figure`.
- Portrait sudah grayscale dari sumber — jangan tambah filter CSS.
- Ikon: `icon.png` (512), `apple-icon.png` (180), `favicon.ico`. OG default: `og-default.png`.

## Routing & URL

- Nama route terpusat di `config/routes.ts`:

```ts
export const routes = {
  home: '/',
  work: (slug: string) => `/work/${slug}`,
  experience: (slug: string) => `/experience/${slug}`,
  about: '/about',
  blog: '/blog',
  article: (slug: string) => `/blog/${slug}`,
  contact: '/contact',
  anchors: {
    work: '/#work',
    about: '/#about',
    experience: '/#experience',
    journal: '/#journal',
  },
} as const;
```

- Tidak ada string route literal di komponen.
- Slug: lowercase, `a-z0-9-`, tanpa trailing slash. Zod `slugSchema` memaksa ini.
- URL kanonis tanpa `www` (atau sebaliknya) — tetapkan satu di `NEXT_PUBLIC_SITE_URL`.

## Error handling

| Kasus | Perilaku |
| --- | --- |
| Slug tidak ditemukan | `notFound()` → `not-found.tsx` dengan link kembali |
| API gagal saat request | `error.tsx` dengan pesan manusiawi + `reset()` |
| API gagal saat build | Build gagal; jangan deploy halaman kosong |
| Response invalid | Zod error di server, log detail, tampilkan error generik |
| Gambar gagal | `Figure` menampilkan rasio tetap + caption, tanpa layout shift |
| Filter blog kosong | Empty state eksplisit + tombol reset filter |

## Env

```bash
# .env.example
NEXT_PUBLIC_SITE_URL=https://gedeyoga.com
CONTENT_SOURCE=mock                 # mock | http
CONTENT_API_URL=                    # wajib bila http
CONTENT_API_TOKEN=                  # server-only
REVALIDATE_SECRET=                  # webhook
NEXT_PUBLIC_PLAUSIBLE_DOMAIN=       # opsional
```

- `config/env.ts` memvalidasi dengan Zod saat server start.
- Variabel rahasia tidak boleh berawalan `NEXT_PUBLIC_`.
- `.env.local` tidak di-commit.

## Konvensi kode

- File: `kebab-case.tsx`; komponen: `PascalCase`; named export.
  Default export hanya untuk file wajib Next (`page.tsx`, `layout.tsx`, `error.tsx`, `opengraph-image.tsx`).
- Satu komponen utama per file. Sub-komponen privat boleh di file yang sama bila < 40 baris dan tidak dipakai ulang.
- Props: `type FooProps = { ... }`, diekspor bila dipakai di luar.
- `import type { ... }` untuk tipe.
- Tidak ada `any`; `unknown` + Zod/guard untuk data eksternal.
- Tidak ada non-null assertion (`!`) kecuali setelah validasi eksplisit.
- CSS: `cn()` untuk merge; `cva` untuk varian; tidak ada template string kondisional panjang.
- Angka ajaib (px, warna, durasi) dilarang; gunakan token atau konstanta bernama.
- Komentar menjelaskan **kenapa**, bukan **apa**.
- Server-only module: `import 'server-only'` di `lib/content/source.ts` dan `http-source.ts`.

## Anti-pattern yang dilarang

1. `fetch` di dalam komponen atau `page.tsx`.
2. Array data contoh di file komponen.
3. `useState` untuk data yang bisa dirender di server.
4. `useEffect` untuk mengambil data.
5. Warna hex / `rgb()` langsung di className atau style.
6. `dark:` variant; gunakan token.
7. `!important`, `style={{ marginTop: 13 }}`.
8. Database/API client di bundle client.
9. `export default` untuk komponen biasa.
10. Halaman baru tanpa metadata + OG image.
