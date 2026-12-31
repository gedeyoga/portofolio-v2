# Portofolio v2 — Documentation

Rencana implementasi website portofolio **Gede Yoga Permana Putra** dengan Next.js.
Dokumen ini adalah sumber kebenaran untuk keputusan produk, arsitektur, desain, data, dan SEO.
Jika kode dan dokumen berbeda, perbaiki kode **atau** dokumen di PR yang sama — jangan biarkan menyimpang.

## Ringkasan keputusan

| Area | Keputusan |
| --- | --- |
| Framework | Next.js **16.4.6** (App Router, React Server Components) |
| UI runtime | React **19.3.1** |
| Bahasa | TypeScript strict |
| Styling | Tailwind CSS **4.3.5** + design token dari FigCraft (`@theme`) |
| Package manager | pnpm **11.25.0** (Node 22.18+) |
| Data | API-first, diakses lewat content layer. Sekarang **mock fixtures**, nanti HTTP API |
| Validasi | Zod di batas data (fixtures maupun respons API) |
| Theme | Light + Dark, `data-color="Dark"` di `<html>`, tanpa flash |
| Rendering | Static / ISR untuk halaman publik, client hanya untuk interaksi kecil |
| SEO | Metadata API, JSON-LD, sitemap, robots, RSS, dynamic OG image |
| Bahasa konten | Inggris (sesuai design), kode & dokumentasi internal boleh Indonesia/Inggris |

## Design source

- File FigCraft: `C:\Users\igdyo\OneDrive\Desktop\portfolio-gedeyoga.figcraft`
- Dokumen: **Portfolio Landing — Gede Yoga** (id `3`)
- Halaman: `Labels` (1), `Components` (4508), `Portfolio` (4509)
- Frame utama:
  - Landing / Light `510`, Landing / Dark `11560`
  - Project detail / Light `1857`, Dark `11774`
  - Experience detail / Light `2281`, Dark `11976`
  - About / Light `2713`, Dark `12192`
  - Blog / Light `3326`, Dark `12341`
  - Article / Light `3397`, Dark `12457`
  - Landing / Mobile — Light `12590`
- Referensi visual hasil export: [`docs/assets/design/`](./assets/design/)

> **Catatan**: FigCraft adalah sumber visual. Jangan mengubah file desain dari sisi implementasi.
> Jika ada perbedaan yang tidak bisa dihindari (font sistem, fluid type), catat di
> [`adr/`](./adr/) dan minta sign-off.

## Struktur dokumen

| Dokumen | Isi | Dibaca oleh |
| --- | --- | --- |
| [00-summary.md](./00-summary.md) | Ringkasan keputusan, satu halaman | semua (mulai di sini) |
| [01-product-brief.md](./01-product-brief.md) | Tujuan, audiens, scope, metrik, prinsip | semua |
| [02-architecture.md](./02-architecture.md) | Stack, folder, dependency rules, data flow, rendering | engineer |
| [03-design-system.md](./03-design-system.md) | Token, tipografi, grid, inventory komponen, parity rules | engineer + designer |
| [04-information-architecture.md](./04-information-architecture.md) | Route, section per halaman, komposisi komponen, responsive | engineer + designer |
| [05-data-contracts.md](./05-data-contracts.md) | Skema Zod/TS, endpoint API masa depan, mock data, caching | engineer + backend |
| [06-seo.md](./06-seo.md) | Metadata matrix, JSON-LD, sitemap/robots/RSS/OG, checklist | engineer + content |
| [07-implementation-plan.md](./07-implementation-plan.md) | Fase, task, acceptance criteria, estimasi, risiko | semua |
| [08-quality-and-workflow.md](./08-quality-and-workflow.md) | Tooling, testing, Git, CI, deploy, monitoring | engineer |
| [09-motion-plan.md](./09-motion-plan.md) | Riset & rencana animasi CSS-only, reduced-motion, tahap M1–M4 | engineer + designer |
| [adr/](./adr/) | Architecture Decision Records (0001 content layer, 0002 fonts, 0003 route, 0004 contact form, 0005 deploy VPS) | engineer |

Panduan operasional untuk agent ada di [`../AGENTS.md`](../AGENTS.md).

## Peta route

| Route | Halaman | Sumber desain |
| --- | --- | --- |
| `/` | Landing (Hero, Work, About, Experience, Journal, CTA) | 510 / 11560 / 12590 |
| `/work/[slug]` | Project detail | 1857 / 11774 |
| `/experience/[slug]` | Experience detail | 2281 / 11976 |
| `/about` | About | 2713 / 12192 |
| `/blog` | Journal index + search/filter | 3326 / 12341 |
| `/blog/[slug]` | Article | 3397 / 12457 |
| `/contact` | Contact + form (**tambahan**, tanpa desain) | — |

Anchor di landing: `#work`, `#about`, `#experience`, `#journal`.
Nav utama: `WORK` → `/#work`, `ABOUT` → `/about`, `BLOG` → `/blog`,
`EXPERIENCE` → `/#experience`, `GET IN TOUCH` → `/contact`.

## Status implementasi

Fase 1–9 sudah dikerjakan (lihat [07-implementation-plan.md](./07-implementation-plan.md)).
Untuk menjalankan proyek, lihat `README.md` di root repo. Jangan menjalankan `create-next-app`
lagi di folder ini — konfigurasi dan `docs/` akan tertimpa.

Rencana berikutnya: [09-motion-plan.md](./09-motion-plan.md) (animasi CSS-only) dan keputusan
publikasi yang masih terbuka di `07-implementation-plan.md`. Jangan menambah library sebelum ada
kebutuhan nyata yang tidak bisa diselesaikan ~30 baris kode.
