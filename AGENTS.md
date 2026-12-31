# AGENTS.md — Portofolio v2

Panduan operasional untuk agent (dan manusia) yang bekerja di repo ini.
Dokumen ini **bukan** pengganti `docs/`; ia merangkum aturan yang paling sering dilanggar.

## Status repo

- **Saat ini:** Fase 1–9 aplikasi **selesai diimplementasikan** — primitives, content layer,
  semua route, SEO/OG, HTTP source + webhook, test (35 unit / 50 e2e), Docker/Caddy skeleton,
  motion CSS-only (M1–M3 dari `docs/09-motion-plan.md`).
- **Berikutnya:** keputusan publikasi (domain, social URLs, CV, analytics, spesifikasi VPS,
  form delivery) + QA manual pra-launch (Lighthouse, Rich Results, screen reader, cross-browser).
- **Target:** `C:/project/portofolio-v2`.
- **Design source of truth:** FigCraft `Portfolio Landing — Gede Yoga`
  (`C:\Users\igdyo\OneDrive\Desktop\portfolio-gedeyoga.figcraft`).
  Jangan mengubah file FigCraft. Referensi visual ada di `docs/assets/design/`.
- **Data:** API-first. Sekarang mock fixtures; nanti HTTP API. Lihat ADR-0001.

Baca sebelum mengubah kode:

0. `docs/00-summary.md` — ringkasan keputusan.
1. `docs/02-architecture.md` — struktur & dependency rules.
2. `docs/03-design-system.md` — token, tipografi, komponen.
3. `docs/05-data-contracts.md` — skema data & content layer.
4. `docs/06-seo.md` — metadata, JSON-LD, sitemap.
5. `docs/07-implementation-plan.md` — urutan pekerjaan & acceptance criteria.

## Stack (pin)

| Item | Versi |
| --- | --- |
| Next.js | 16.4.6 (App Router) |
| React | 19.3.1 |
| TypeScript | 5.x, strict |
| Tailwind CSS | 4.3.5 |
| Node | ≥ 22.18 |
| pnpm | 11.25.0 |
| Zod | latest 4.x yang kompatibel |

Jangan menambah dependency tanpa alasan yang tidak bisa diselesaikan ~30 baris kode.
Dilarang: UI kit besar, CSS-in-JS, state manager global, axios, moment, animation library.

## Commands

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
pnpm typecheck
pnpm test          # vitest watch
pnpm test:run
pnpm test:e2e
pnpm format
```

Scaffold sudah dilakukan pada Fase 1 (manual, versi dipin). **Jangan** menjalankan
`create-next-app` lagi di folder ini — akan menimpa konfigurasi dan `docs/`.
Tambahkan dependency hanya lewat `pnpm add` dengan alasan yang jelas:

```bash
pnpm add zod clsx tailwind-merge class-variance-authority
```

## Peta arsitektur

```
src/app          routing, metadata, komposisi halaman
src/features     komponen + query per domain (profile, work, experience, journal)
src/components   ui primitives + layout + section presentational
src/lib/content  SATU-SATUNYA akses data (schema, source, accessor)
src/lib/seo      metadata, JSON-LD, OG helpers
src/content      fixtures dummy (bukan komponen)
src/config       site, routes, nav, env
src/styles       tokens.css, typography.css
```

Arah dependensi:

```
app → features → components → lib → config
```

Aturan keras:

1. `components/ui` tidak boleh mengimpor `features`, `content`, atau `app`.
2. `components/*` tidak boleh mengimpor `features/*`.
3. `features/*` tidak boleh saling mengimpor.
4. `lib/*` tidak boleh mengimpor komponen; primitive server seperti `cache` dari React dan
   `next/og` (khusus `lib/seo/og.tsx`) diizinkan.
5. Hanya `lib/content/*` yang tahu mock vs HTTP.
6. Hanya `config/*` yang membaca `process.env` (kecuali helper `NEXT_PUBLIC_SITE_URL`).
7. `"use client"` hanya di daun interaktif: `theme-toggle`, `mobile-menu`, `blog-tools`,
   `contact-form`, `error.tsx`.
8. Tidak ada `fetch` di komponen atau `page.tsx`.
9. Tidak ada array data contoh di file komponen.
10. Tidak ada warna/spacing/font-size hardcoded; gunakan token.

## Single Source of Truth

| Hal | Pemilik |
| --- | --- |
| Bentuk data & tipe | `src/lib/content/schema.ts` (Zod → `z.infer`) |
| Sumber data | `src/lib/content/source.ts` + `mock-source.ts` / `http-source.ts` |
| Filter draft/sort/next | `src/lib/content/index.ts` + `features/*/queries.ts` |
| Warna, spacing, tipografi | `src/styles/tokens.css` |
| Route | `src/config/routes.ts` |
| Nav & label global | `src/config/nav.ts` + `src/config/copy.ts` |
| Metadata & JSON-LD | `src/lib/seo/*` + `generateMetadata` per page |
| Label section berulang | `src/config/copy.ts` |
| Detail desain | FigCraft + `docs/assets/design/` |

Jika dua tempat mendefinisikan hal yang sama, itu bug. Perbaiki di PR yang sama.

## Data rules

- UI hanya memanggil accessor: `getProjects`, `getProject`, `getArticles`, `getProfile`, dst.
- Jangan memanggil `source.*` langsung dari komponen.
- Jangan mengirim `body` artikel ke client untuk filter blog; gunakan `getArticleSummaries`.
- `draft` difilter **hanya** di accessor, sekali.
- Semua tanggal ISO 8601 UTC; format dengan util `formatDate`, bukan `toLocaleDateString` liar.
- Slug: `lowercase-kebab-case`; jangan ubah slug tanpa redirect 301.
- Setiap gambar wajib `src`, `alt`, `width`, `height`. Alt tidak boleh kosong di skema.
- Saat menambah field: schema → fixtures → test → (nanti) `http-source` → komponen → docs.
- Runtime validation wajib untuk respons API. Jangan percaya `JSON.parse` mentah.

Ganti mock → API **tanpa** menyentuh komponen. Jika perlu mengubah komponen, ada kebocoran
abstraksi; perbaiki content layer.

## Design rules

- Sudut **0**; tanpa shadow/gradient/radius.
- Garis 1px (`line/default`), bukan border 2px.
- Font: `--font-serif` (TeX Gyre Pagella, display), `--font-sans` (Inter, UI/body),
  `--font-mono` (Inconsolata, label). Semua lewat `src/app/fonts.ts` (`next/font/local`) dari
  `public/fonts/`. Jangan memakai `next/font/google` atau CDN.
- Jangan menaruh Palatino Linotype atau Consolas di `public/` — proprietary (ADR-0002).
  Jangan menghapus `LICENSE-*.txt` di `public/fonts/`.
- Light & dark wajib dicek; jangan memakai `dark:` Tailwind.
- Tema: `data-color="Dark"` di `<html>`; inline script sebelum paint; `localStorage`.
- Jangan membulatkan spacing desain (22, 52, 84, 3, 10, 14, 26 tetap).
- Jangan menambah warna di luar token.
- Jangan mengubah urutan section landing atau copy desain tanpa persetujuan.
- Foto portrait hero grayscale; foto project/gallery natural. Caption wajib.
- Aset lokal ada di `public/images/` (export FigCraft, `.webp` + `@2x`). Nama file & rasio
  **tetap**: portrait 35:33, thumb 5:3, hero project 36:14, about 3:2. Lihat `public/images/README.md`.
- Jangan menambah filter CSS pada portrait — sudah grayscale di sumber.
- Ikon/OG di root `public/`: `icon.png`, `apple-icon.png`, `favicon.ico`, `og-default.png`.
- Motion maksimal 200ms, hanya opacity/transform kecil; hormati `prefers-reduced-motion`.
- Jika ragu, ukur di FigCraft dan bandingkan dengan `docs/assets/design/`.

## Component rules

- Server Component default. Client hanya bila butuh state/effect/browser API.
- Satu komponen utama per file; named export. Default export hanya file wajib Next.
- File `kebab-case.tsx`, komponen `PascalCase`.
- Props: `type XProps = { ... }`; ekspor bila dipakai ulang.
- Varian memakai `cva`; merge class dengan `cn()`.
- Komponen presentational menerima data via props; tidak mengambil data sendiri.
- Jangan membuat komponen baru jika primitif yang ada bisa dikomposisi.
- Hapus komponen yang tidak dipakai; jangan tinggalkan kode mati.
- Target ukuran: < 200 baris per file; jika lebih, pecah dengan alasan yang jelas.

### Resep: menambah halaman

1. Tambah route di `config/routes.ts`.
2. Buat `src/app/<route>/page.tsx` (server).
3. Tambah `generateMetadata` (title, description, canonical, OG).
4. Ambil data lewat accessor; tangani `null` dengan `notFound()`.
5. Komposisi dari `features/*` + `components/*`; jangan markup panjang di page.
6. Tambah ke `sitemap.ts`.
7. Tambah JSON-LD jika tipe konten baru.
8. Tambah e2e + axe untuk route.
9. Update `docs/04-information-architecture.md` bila struktur berubah.

### Resep: menambah komponen

1. Tentukan lapisan: primitive (`ui`), layout, section, atau feature.
2. Cek apakah varian komponen lama cukup.
3. Implementasi server component; tambah `"use client"` hanya jika perlu.
4. Gunakan token; tanpa hex/px ajaib.
5. Tambah state hover/focus/empty/error bila relevan.
6. Tambah unit test render + varian.
7. Cek light/dark, 390/1440, keyboard.

### Resep: menambah field konten

1. `schema.ts` (Zod + tipe infer).
2. Fixtures terkait.
3. `tests/unit/fixtures.test.ts`.
4. `http-source.ts` bila mapping API berbeda.
5. Komponen yang menampilkan.
6. Docs `05-data-contracts.md` + contoh JSON.
7. `pnpm typecheck && pnpm test:run`.

## Contact form rules

- Route `/contact`; field **Name, Subject, Email, Message** (ADR-0004).
- Validasi Zod di **server** (Server Action). Client hanya untuk feedback cepat.
- `useActionState`; jangan `fetch` manual ke API dari client.
- Status stub **wajib** terlihat: `Thanks — form is not connected yet.`
  Jangan tampilkan sukses palsu; jangan hapus copy ini sampai pengiriman nyata dipasang.
- Error inline per field + ringkasan `role="alert"`; `aria-invalid`, `aria-describedby`.
- Label nyata (bukan placeholder-only), border 1px, sudut 0, tanpa shadow.
- Honeypot `website` disembunyikan dengan `sr-only` + `tabIndex={-1}`, bukan `display:none`.
- Saat menyambungkan pengiriman: ubah `features/contact/actions.ts` saja + tambah rate limit.
  Markup, field, dan validasi tidak boleh berubah.

## SEO rules

- Setiap halaman: title unik ≤ 60 char, description 50–160 char, canonical self-referencing.
- Root `metadataBase` dari `NEXT_PUBLIC_SITE_URL`; title template `%s — Gede Yoga`.
- `generateMetadata` memakai accessor yang sama dengan page (React `cache()`).
- OG image 1200×630: default + per article/project.
- JSON-LD disanitasi (`<` → `\u003c`); jangan memalsukan `wordCount`/`dateModified`.
- Sitemap hanya halaman publik; tanpa draft/filter query.
- `robots.txt` + staging `noindex`.
- Satu `<h1>` per halaman; heading hierarkis; alt bermakna.
- Jangan memakai `dangerouslySetInnerHTML` selain JSON-LD.
- Detail checklist: `docs/06-seo.md`.

## Accessibility rules

- Target WCAG 2.2 AA.
- Skip link ke `#main`.
- Focus-visible 2px accent, offset 2px; jangan dihapus.
- Target sentuh ≥ 44×44.
- Mobile menu: `aria-expanded`, focus trap, Esc, scroll lock, fokus kembali.
- Filter: `aria-pressed` atau tabs, jangan campur.
- Gambar dekoratif `alt=""`; gambar konten alt deskriptif.
- Cek keyboard-only, 200% zoom, reduced motion, high contrast.

## Testing

- Unit: schema, accessor, util, komponen kunci, JSON-LD.
- E2E: landing → project → next; blog filter/search/empty; article; 404; theme; mobile menu;
  contact form (invalid + stub success).
- axe: 0 critical/serious di semua route (light & dark).
- Jangan snapshot seluruh halaman.
- Jangan mock content layer di test komponen; beri props eksplisit.

## Git

- Branch pendek dari `main`: `feat/...`, `fix/...`, `chore/...`, `docs/...`.
- Conventional Commits: `feat(landing): ...`, `fix(nav): ...`.
- Satu commit = satu maksud. Jangan campur reformat besar dengan logika.
- PR < 400 baris bila memungkinkan; sertakan screenshot light/dark untuk perubahan visual.
- Jangan commit `.env.local`, file FigCraft, atau screenshot besar selain referensi docs.

## Environment

```bash
NEXT_PUBLIC_SITE_URL=https://gedeyoga.com
CONTENT_SOURCE=mock              # mock | http
CONTENT_API_URL=
CONTENT_API_TOKEN=               # server-only
REVALIDATE_SECRET=               # webhook
```

- Validasi env dengan Zod di `config/env.ts`.
- Rahasia tidak boleh berawalan `NEXT_PUBLIC_`.
- Jangan menaruh token di komponen client.

## Definition of Done

- [ ] Fungsional sesuai acceptance criteria fase.
- [ ] `pnpm lint`, `pnpm typecheck`, `pnpm test:run`, `pnpm build` hijau.
- [ ] Tidak ada token/data hardcoded di komponen.
- [ ] Light & dark, 390 & 1440 diperiksa.
- [ ] Keyboard + focus + axe diperiksa.
- [ ] Metadata + OG untuk route baru.
- [ ] Docs diperbarui jika kontrak/struktur berubah.
- [ ] Tidak ada `console.log`, `TODO` tanpa issue, atau kode mati.

## Anti-pattern (langsung tolak)

1. `fetch` di komponen/page.
2. Data dummy di file komponen.
3. `useEffect` untuk fetching.
4. Warna hex / `style={{ ... }}` untuk layout.
5. `dark:` variant.
6. `any`, `as` untuk memaksa tipe data eksternal.
7. `dangerouslySetInnerHTML` di luar JSON-LD.
8. Halaman baru tanpa metadata/OG.
9. Duplikasi tipe konten di luar `schema.ts`.
10. Mengubah FigCraft atau copy desain tanpa persetujuan.

## Keputusan & pertanyaan terbuka

- ADR-0001: content layer API-first (accepted).
- ADR-0002: font berlisensi terbuka — TeX Gyre Pagella / Inter / Inconsolata (accepted).
- ADR-0003: route model, tanpa `/work` & `/experience` index (accepted).
- ADR-0004: `/contact` + form stub, belum mengirim (accepted).
- ADR-0005: deploy VPS sendiri, Docker standalone + Caddy (accepted).
- Terbuka: domain final, analytics, URL sosial, ketersediaan CV PDF, spesifikasi VPS, kapan form
  disambungkan. Lihat `docs/07-implementation-plan.md` bagian “Pertanyaan terbuka”.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
