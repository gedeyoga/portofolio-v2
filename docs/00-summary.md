# Ringkasan keputusan (untuk review cepat)

Satu halaman. Detail ada di dokumen masing-masing.

## Yang akan dibangun

6 route + `/contact`: `/`, `/work/[slug]`, `/experience/[slug]`, `/about`, `/blog`, `/blog/[slug]`,
`/contact`. Light + dark, responsif 320–1920, konten dari API (sekarang mock).
Form contact sudah dibangun tetapi **belum mengirim** (stub, ADR-0004).

## Keputusan kunci

| # | Keputusan | Alasan singkat | Dokumen |
| --- | --- | --- | --- |
| 1 | Next.js 16 App Router + RSC | Konten server-rendered, JS kecil, SEO | `02` |
| 2 | TypeScript strict + Zod | Satu sumber tipe & validasi runtime | `05` |
| 3 | Tailwind 4 + token FigCraft | Parity desain, tanpa CSS runtime | `03` |
| 4 | Semua data lewat `lib/content` | Migrasi mock → API tanpa ubah komponen | ADR-0001 |
| 5 | Mock fixtures sekarang, `http-source` nanti | API belum ada, tapi kontrak sudah final | `05` |
| 6 | Tema via `data-color`, bukan `dark:` | Token tunggal, tidak ada divergensi light/dark | `02` |
| 7 | Nav ke anchor, detail via route | Sesuai desain, URL detail tetap shareable | ADR-0003 |
| 8 | Font berlisensi terbuka (Pagella / Inter / Inconsolata) | Klon Palatino & mono OFL; aman untuk publik | ADR-0002 |
| 9 | Tanpa CMS, tanpa UI kit | YAGNI; bundle & maintenance kecil | `02` |
| 10 | SEO lengkap di fase 7, bukan tambalan | Metadata, JSON-LD, sitemap, OG dari data | `06` |
| 11 | `/contact` + form stub | Route terpisah; validasi nyata, pengiriman belum | ADR-0004 |

## Struktur komponen (ringkas)

```
components/ui        Container, Section, SectionIntro, Label, Rule, ActionLink, Arrow, MetaList,
                     Figure, Prose, Tag, Field, SubmitButton
components/layout    SiteHeader, PrimaryNav, MobileMenu, ThemeToggle, FooterCta, SiteFooter
components/sections  PageHeader, SectionHeading, ProjectRow, ExperienceRow, JournalCard,
                     FeatureGrid, StackTable, Gallery, NextUp
features/*           komposisi domain + query (hero, about-teaser/body, work, experience, journal, profile)
```

Aturan: `app → features → components → lib → config`. Tidak ada arah balik. Tidak ada `fetch` di
komponen.

## Single source of truth

| Hal | Pemilik |
| --- | --- |
| Tipe & validasi konten | `src/lib/content/schema.ts` |
| Sumber data | `src/lib/content/source.ts` (+ mock/http) |
| Filter & sort | `src/lib/content/index.ts` |
| Design token | `src/styles/tokens.css` |
| Route | `src/config/routes.ts` |
| Nav | `src/config/nav.ts` |
| Label berulang | `src/config/copy.ts` |
| Metadata/JSON-LD | `src/lib/seo/*` |

## Dummy data

3 project (Balimmo, Konek Market, Nusa Collection), 3 experience (Balimmo, Freelance, STMIK STIKOM),
3 artikel, 1 profile, 1 site config. Semua copy mengikuti FigCraft; field tambahan ditandai di
`05-data-contracts.md`.

## Estimasi

15 hari kerja + buffer ≈ 18 hari, 5 milestone:
M1 landing → M2 semua halaman → M3 SEO → M4 siap API → M5 live.

## Yang perlu kamu putuskan sebelum coding

1. Domain final.
2. `/#experience` cukup, atau perlu `/experience` index (halaman daftar)?
3. Analytics: Plausible / tidak ada?
4. Aset nyata (foto, CV PDF, URL sosial).
5. Form contact: sambungkan ke Resend sebelum launch, atau rilis dengan status stub?
6. Spesifikasi VPS (RAM/CPU) — mempengaruhi build di CI vs VPS dan image optimizer.

Sudah diputuskan:

- Contact: route `/contact` + form (Name, Subject, Email, Message); pengiriman **belum** aktif
  (ADR-0004).
- Index: tidak dibuat untuk MVP; nav memakai anchor (ADR-0003).
- Font: **TeX Gyre Pagella** (pengganti Palatino Linotype), **Inconsolata** (pengganti Consolas),
  **Inter** tetap. Semua berlisensi terbuka, di-self-host sebagai `.woff2` (ADR-0002).
  Line break diverifikasi ulang lewat screenshot.
- Deploy: **VPS sendiri**, Docker standalone + Caddy + GHCR (ADR-0005).

## Mulai dari mana

Baca `docs/README.md` → `docs/02-architecture.md` → `docs/07-implementation-plan.md`,
lalu jawab 6 pertanyaan di atas.