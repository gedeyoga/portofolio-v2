# 07 — Implementation Plan

Estimasi dalam **hari kerja satu engineer** (fokus, tanpa meeting). Buffer 20% di luar total.
Urutan bersifat dependency-driven, bukan tanggal.

## Status eksekusi

Terakhir diperbarui: 2026-11-16.

- [x] Fase 1–9 **dokumentasi** (plan, kontrak, SEO, workflow, ADR).
- [x] Audit konsistensi docs: ikon apple, path portrait JSON-LD, pemilik batas landing,
      panjang title, guard `getAdjacent`, pemilik `titleTemplate`, siklus boundary, dan
      signature `revalidateTag` Next 16.
- [x] Fase 1 aplikasi (scaffold) — shell, token, fonts, config, env, CI skeleton.
- [x] Fase 2 — primitives & design system (termasuk test render; halaman `/dev` sengaja
      tidak dibuat, primitif diverifikasi lewat halaman nyata + test komponen).
- [x] Fase 3 — content layer: schema Zod, fixtures, mock + HTTP source, accessor, 1 fixture draft.
- [x] Fase 4 — landing: hero, work, about teaser, experience, journal, CTA/footer.
- [x] Fase 5 — detail project/experience + `/about` (kondisional section kosong).
- [x] Fase 6 — blog + filter/search client, article, contact form stub.
- [x] Fase 7 — metadata per route, JSON-LD, sitemap, robots, RSS, OG dinamis.
- [x] Fase 8 — HTTP source + `/api/revalidate` (secret + allowlist tag).
- [x] Fase 9 — 35 unit test, 50 e2e (axe light/dark desktop+mobile + motion), Dockerfile, compose, Caddy.

Selanjutnya: animasi M1–M3 selesai (lihat `09-motion-plan.md`, M4 masih usulan), lalu
**keputusan publikasi** (domain, social URLs, CV, analytics, VPS, form delivery)
dan verifikasi manual pra-launch (Lighthouse, Rich Results, screen reader, cross-browser).

Catatan implementasi:

- Scaffold dibuat manual (bukan `create-next-app` di folder ini) agar versi pin tidak tertimpa
  dan `docs/` tetap utuh. Husky/commitlint/lint-staged ditunda sampai repo git diinisialisasi.
- `fg/subtle` light disesuaikan `#6F6F6B` → `#6D6D69` setelah audit axe (lihat `03-design-system.md`).
- `next start` dipakai lokal/e2e; output standalone hanya aktif di image Docker lewat
  `BUILD_STANDALONE=1` (lihat `08-quality-and-workflow.md`).
- Deployment files (Dockerfile/compose/Caddy/deploy workflow) adalah skeleton; belum di-deploy
  karena spesifikasi VPS & domain final masih terbuka.
- `cn()` dikonfigurasi dengan `extendTailwindMerge` agar kelas tipografi custom
  (`text-page-title`, `text-label`, dst.) tidak dianggap sebagai warna dan dibuang.
- Mobile menu panel tetap berada di DOM (`hidden` saat tutup). Jika di-unmount lewat
  `{open && ...}`, klik `<Link>` batal dan halaman tidak berpindah. Toggle tema juga tersedia
  di header mobile, bukan hanya di dalam panel.
- Panel `fixed inset-0` menutupi header, jadi tombol close **harus** ada di dalam panel
  (header tidak bisa disentuh saat panel terbuka; `Escape` tidak tersedia di HP).
- Akses `pnpm dev` dari HP via IP LAN memerlukan `allowedDevOrigins` di `next.config.ts`;
  tanpa itu Next 16 memblokir asset dev dan UI tidak ter-hidrasi (tombol mati).

## Ringkasan fase

| Fase | Fokus | Hari | Milestone |
| --- | --- | --- | --- |
| 0 | Keputusan & sign-off | 0.5 | — |
| 1 | Fondasi project | 1.0 | — |
| 2 | Primitives & token | 1.5 | — |
| 3 | Content layer + fixtures | 1.0 | — |
| 4 | Layout + landing | 2.5 | **M1: landing siap review** |
| 5 | Detail pages | 2.0 | **M2: semua halaman** |
| 6 | Blog + article + contact | 2.5 | **M2** |
| 7 | SEO & metadata | 1.0 | **M3: SEO lengkap** |
| 8 | Integrasi API | 1.5 | **M4: siap produksi** |
| 9 | QA & launch | 1.5 | **M5: live** |
|  | **Total** | **15** | + 20% buffer ≈ **18 hari** |

Fase 5 dan 6 bisa dikerjakan paralel oleh dua engineer setelah fase 4.
Fase 8 bisa dimulai lebih awal (setelah kontrak API disetujui) di branch terpisah.

## Fase 0 — Keputusan & sign-off (0.5 hari)

Tugas:

- [ ] Konfirmasi domain produksi + `NEXT_PUBLIC_SITE_URL`.
- [x] Font pengganti berlisensi terbuka dipilih & diunduh (ADR-0002): TeX Gyre Pagella / Inter /
      Inconsolata di `public/fonts/`.
- [ ] Verifikasi wrap headline setelah Pagella dipasang (hero 108px, CTA 84px) — sesuaikan lebar
      paragraf, bukan tracking global.
- [ ] Konfirmasi route & nav (termasuk apakah `/#experience` cukup atau perlu `/experience`).
- [ ] Konfirmasi kontrak data (`05-data-contracts.md`) dengan pemilik API.
- [x] Aset placeholder dari FigCraft diekspor ke `public/images/` (portrait, 3 thumb, hero project,
      2 about) + `icon.png` / `apple-icon.png` / `favicon.ico` / `og-default.*`.
- [ ] Ganti placeholder dengan foto asli (nama file & rasio tetap), atau konfirmasi placeholder cukup
      untuk launch.
- [ ] CV PDF (opsional, bunuh tombol bila tidak dipublikasikan).
- [ ] Konfirmasi URL LinkedIn, GitHub, dan email publik.
- [ ] Putuskan analytics (Plausible / none).
- [x] Target deploy: VPS sendiri, Docker standalone + Caddy (ADR-0005).

Output: keputusan dicatat di `docs/adr/` atau checklist ini, tidak ada pertanyaan terbuka yang
menghambat fase 1.

**Selesai bila:** tidak ada item di atas yang masih "TBD" saat coding dimulai.

## Fase 1 — Fondasi project (1 hari)

Tugas:

- [x] Scaffold Next.js di folder sementara (folder project sudah berisi `docs/` & `AGENTS.md`),
      lalu salin hasilnya tanpa menimpa dokumentasi.
- [x] Pin versi: Next 16.4.6, React 19.3.1, Tailwind 4.3.5.
- [x] `tsconfig` strict + `noUncheckedIndexedAccess`.
- [x] ESLint flat config + `eslint-plugin-boundaries` (aturan dependensi).
- [x] Prettier + `prettier-plugin-tailwindcss`.
- [x] `src/styles/tokens.css` dari FigCraft (warna, spacing, size).
- [x] `src/styles/typography.css` + kelas tipografi.
- [x] `src/app/fonts.ts` via `next/font/local` (file sudah ada di `public/fonts/`) + variabel CSS
      `--font-serif`, `--font-sans`, `--font-mono`.
- [x] `config/env.ts` (Zod), `.env.example`.
- [x] `config/site.ts`, `config/routes.ts`, `config/nav.ts`.
- [x] Root layout: html lang, theme script, skip link, header/footer placeholder, JSON-LD Person.
- [x] `not-found.tsx`, `error.tsx`, `loading.tsx` dasar.
- [x] Script: `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `test:e2e`, `format`.
- [x] CI skeleton (typecheck + lint + build).
- [x] README root (cara jalan, env, struktur).

Acceptance:

- `pnpm dev` menampilkan shell kosong dengan token benar di light & dark.
- Tidak ada flash tema saat reload.
- `pnpm typecheck && pnpm lint && pnpm build` hijau.
- Tidak ada import yang melanggar boundary (uji dengan import sengaja).

Risiko: konfigurasi Tailwind v4 + Next 16. Uji token di satu halaman sebelum lanjut.

## Fase 2 — Primitives & design system (1.5 hari)

Tugas:

- [ ] `cn()` + `cva` setup.
- [ ] `Container`, `Section`, `Rule`, `Label`.
- [ ] `ActionLink` (inline primary/secondary/button) + `Arrow`.
- [ ] `MetaList`/`MetaItem`, `Figure`, `Prose`, `Tag`.
- [ ] `SectionHeading`, `PageHeaderShell`.
- [ ] Unit test render + variant (Vitest + Testing Library).
- [ ] Dokumentasi singkat props di komentar file (bukan Storybook).
- [ ] Cek visual tiap primitive di halaman sementara `/dev` (tidak di-deploy / dihapus sebelum launch).

Acceptance:

- Setiap primitive dapat dirender dengan data dummy minimal.
- Tidak ada nilai warna/spacing hardcoded di primitive.
- Varian sesuai tabel di `03-design-system.md`.
- Focus ring terlihat di semua elemen interaktif.

## Fase 3 — Content layer + fixtures (1 hari)

Tugas:

- [ ] `lib/content/schema.ts` lengkap (project, experience, article, profile, site).
- [ ] `source.ts` + `mock-source.ts` + `http-source.ts` (stub).
- [ ] `index.ts` accessor + `cache()` + filter published + sort.
- [ ] Fixtures: 3 project, 3 experience, 3 article, 1 profile, site config.
- [ ] `config/copy.ts` (label section, jumlah item, nav).
- [ ] Unit test: fixtures valid, slug unik, accessor memfilter draft, `getAdjacent` wrap.
- [ ] `lib/utils`: formatDate, readingTime, absoluteUrl, cn.

Acceptance:

- Semua fixture lolos `schema.parse`.
- Mengubah `status` ke `draft` membuat item hilang dari landing, sitemap, dan route detail.
- Tidak ada import `content/*` dari komponen UI.

## Fase 4 — Layout + landing (2.5 hari)

Tugas:

- [ ] `SiteHeader` desktop: wordmark, nav, label portofolio, border 1px.
- [ ] `MobileMenu` (focus trap, Esc, scroll lock, aria-expanded).
- [ ] `ThemeToggle` (localStorage, system default, aria-pressed).
- [ ] `features/profile/Hero` (kicker, h1, subhead, actions, meta, figure).
- [ ] `features/work/WorkSection` + `ProjectRow` (desktop & mobile).
- [ ] `features/profile/AboutTeaser`.
- [ ] `features/experience/ExperienceSection` + `ExperienceRow`.
- [ ] `features/journal/JournalSection` + `JournalCard`.
- [ ] `FooterCta` + `SiteFooter` + bar.
- [ ] Anchor `#work`, `#about`, `#experience`, `#journal` + `scroll-mt`.
- [ ] Responsive 320 / 390 / 768 / 1024 / 1440 / 1920.
- [ ] Screenshot comparison dengan `assets/design/landing-*.png`.

Acceptance:

- Landing light & dark identik strukturnya dengan desain (spacing/typografi dalam toleransi 2px).
- Tidak ada horizontal scroll di 320px.
- Nav mobile bisa dibuka/tutup dengan keyboard saja.
- Semua section berasal dari data; tidak ada array hardcoded.
- LCP image memakai `priority`; gambar lain lazy.

## Fase 5 — Detail pages (2 hari)

Tugas:

- [ ] `PageHeader` project (label, badge, h1 140, dek, role, 5 meta).
- [ ] `Cover` + caption.
- [ ] `FeatureGrid`, `StackTable`, `Gallery`.
- [ ] `NextUp` (project) dari `getAdjacent`.
- [ ] `PageHeader` experience + role history, responsibilities, highlights, tools, gallery.
- [ ] `/about`: intro, why, principles, photos, education.
- [ ] `generateStaticParams` + `generateMetadata` + `notFound()`.
- [ ] Conditional rendering untuk section kosong.
- [ ] Responsive & dark mode.
- [ ] Screenshot comparison.

Acceptance:

- Semua 3 project & 3 experience dapat dibuka.
- Slug tidak valid → 404 dengan status 404.
- Project/experience tanpa gallery/roles tetap rapi.
- "Next project" tidak pernah menunjuk ke diri sendiri.
- Judul 140px turun menjadi 56px di mobile tanpa overflow.

## Fase 6 — Blog + article + contact (2.5 hari)

Tugas:

- [ ] `/blog` header + `BlogTools` (search + filter + count + clear).
- [ ] Sinkronisasi `?q=` & `?category=` tanpa full reload.
- [ ] Grid 1/2/3 kolom + empty state.
- [ ] `/blog/[slug]` header, hero, `ArticleBody` (semua block), author card, next article.
- [ ] `Prose` styling: h2, p, ul/ol, blockquote, callout, divider, link.
- [ ] Anchor heading + `scroll-mt`.
- [ ] Reading time dari body (fallback API).
- [ ] Keyboard & screen reader test untuk filter.
- [ ] `/contact`: header, form (Name, Subject, Email, Message), sidebar email/lokasi/social.
- [ ] `features/contact/schema.ts` (Zod) + Server Action stub + `useActionState`.
- [ ] Error inline per field, ringkasan `role="alert"`, pending state, sukses stub jelas.
- [ ] Honeypot `website` (hidden) disiapkan untuk fase pengiriman.
- [ ] Responsive & dark mode.

Acceptance:

- Filter + search bekerja < 100ms untuk 3–50 artikel.
- Filter kosong menampilkan pesan, bukan grid kosong.
- URL dapat di-share dan tombol back memulihkan state.
- Semua block type ter-render; tidak ada `dangerouslySetInnerHTML`.
- Body artikel max 700px dan nyaman dibaca di mobile.
- Form tidak bisa submit dengan data invalid; error muncul di field yang salah.
- Submit valid menampilkan `Thanks — form is not connected yet.` (bukan sukses palsu).
- Form dapat diselesaikan dengan keyboard saja; label terhubung ke input.

## Fase 7 — SEO & metadata (1 hari)

Tugas:

- [ ] Root metadata + template + canonical.
- [ ] `generateMetadata` per route.
- [ ] JSON-LD: Person, WebSite, BlogPosting, CreativeWork, ProfilePage, BreadcrumbList.
- [ ] `sitemap.ts`, `robots.ts`, `rss.xml`.
- [ ] OG image default + per article/project.
- [ ] `manifest.webmanifest` + ikon.
- [ ] `noindex` untuk 404/error/preview.
- [ ] Validator: Rich Results, Schema, W3C feed, OG debugger.
- [ ] Lighthouse mobile.

Acceptance:

- Semua checklist di `06-seo.md` tercentang.
- Tidak ada title/description duplikat.
- OG image tampil benar di 3 validator.
- Sitemap hanya berisi halaman publik.

## Fase 8 — Integrasi API (1.5 hari)

Prasyarat: kontrak API disetujui; endpoint staging tersedia.

Tugas:

- [ ] Finalisasi `http-source.ts`: fetch, header, token, timeout (`AbortSignal.timeout(8000)`).
- [ ] Zod parsing respons + error mapping.
- [ ] Tag cache + revalidate 300/3600.
- [ ] `/api/revalidate` + allowlist tag + secret.
- [ ] `CONTENT_SOURCE=http` di staging.
- [ ] Uji: API down, 404, 500, JSON invalid, timeout.
- [ ] Contract test: fixture vs respons API (snapshot).
- [ ] Hapus asumsi mock-only dari build (tetap sediakan fallback CI).
- [ ] Dokumentasikan env produksi.

Acceptance:

- Mengganti `CONTENT_SOURCE` tidak mengubah satu baris pun di komponen.
- Webhook memperbarui halaman dalam < 5 detik (ISR).
- API timeout menampilkan error page, bukan halaman kosong.
- Build dengan API staging sukses.

## Fase 9 — QA & launch (1.5 hari)

Tugas:

- [ ] axe di semua route (light & dark) — 0 critical/serious.
- [ ] Keyboard-only pass: nav, menu, filter, article links.
- [ ] Screen reader spot check (VoiceOver/NVDA) untuk landing & article.
- [ ] Playwright: landing → project → next, blog filter, article nav, 404, contact form.
- [ ] Cross-browser: Chrome, Safari, Firefox (desktop + iOS).
- [ ] Lighthouse semua route (mobile) + budgets.
- [ ] Cek 320px, zoom 200%, reduced motion, forced colors.
- [ ] Meta/OG preview di LinkedIn, X, WhatsApp.
- [ ] Domain, DNS, HTTPS, redirect www/non-www.
- [ ] Environment produksi + secret.
- [ ] Sitemap submit ke Search Console; RSS submit.
- [ ] Monitoring error (Sentry / `docker compose logs`) + analytics.
- [ ] Backup akses (owner email, repo, GHCR, SSH key VPS, `.env.production`).

Acceptance:

- Semua definition of done di bawah terpenuhi.
- Tidak ada error console di produksi.
- Rollback plan jelas (revert deployment sebelumnya).

## Definition of Done (per PR)

- [ ] Fungsional sesuai acceptance criteria fase.
- [ ] Typecheck, lint, unit test, build hijau.
- [ ] Tidak ada token hardcoded / data hardcoded di komponen.
- [ ] Light & dark diperiksa.
- [ ] 390px & 1440px diperiksa.
- [ ] Keyboard & focus diperiksa.
- [ ] Metadata + OG untuk halaman baru.
- [ ] Tidak ada `console.log`, `TODO` tanpa issue, atau kode mati.
- [ ] Docs diperbarui bila kontrak/struktur berubah.

## Risiko & mitigasi

| Risiko | Dampak | Mitigasi |
| --- | --- | --- |
| Pagella ≠ Palatino Linotype (wrap headline bergeser) | Sedang | Verifikasi screenshot hero & CTA; koreksi `max-width`; toleransi line break dicatat di PR |
| Ukuran font berat | Rendah | Sudah di-subset ke Latin; preload hanya 2 file |
| VPS tanpa CDN → cache ISR per instance | Sedang | Satu replica + volume `next-cache`; Cloudflare bila traffic naik (ADR-0005) |
| API terlambat | Sedang | Mock layer sudah production-shaped; integrasi hanya tukar source |
| Skema API berbeda | Sedang | Zod + mapping terisolasi; contract test |
| Gambar asli besar / tidak konsisten | Tinggi (LCP) | Pipeline resize + WebP; budget 250 KB hero; placeholder FigCraft sudah ±37 KB (720×280) |
| Dynamic OG gagal di build | Sedang | Uji di fase 7, bukan saat launch; fallback OG statis |
| Scope creep (index page, CMS) | Sedang | Backlog di bawah; tidak masuk MVP tanpa trade-off |
| Dark mode flash | Rendah | Inline script sebelum paint |
| Next 16 caching berubah | Sedang | Uji ISR + webhook di staging; dokumentasikan |
| Copy dummy dianggap final | Rendah | Tandai `content/fixtures` dan review bersama |
| Form contact terlihat aktif padahal stub | Sedang | Copy status eksplisit; sambungkan sebelum launch atau sembunyikan |

## Pertanyaan terbuka

1. Domain final: `gedeyoga.com` atau lain?
2. Apakah `/#experience` cukup, atau perlu halaman index `/experience` (halaman daftar)?
3. Sumber analytics: Plausible atau tidak sama sekali?
4. Apakah CV PDF boleh dipublikasikan?
5. Social URLs final (LinkedIn/GitHub)?
6. Apakah artikel akan punya gambar per section (butuh field `image` di body)?
7. Spesifikasi VPS (RAM/CPU) — build di CI, image optimizer berjalan di VPS.
8. Apakah perlu halaman 404 kustom dengan desain, atau cukup teks?
9. Form contact: sambungkan ke Resend sebelum launch, atau rilis dengan status stub?

Sudah diputuskan:

- Contact: route `/contact` + form (Name, Subject, Email, Message); pengiriman **belum** aktif
  (ADR-0004).
- Index: tidak dibuat untuk MVP; nav memakai anchor (ADR-0003).
- Font: diganti dengan padanan berlisensi terbuka dan di-self-host (ADR-0002):
  TeX Gyre Pagella (display), Inter (UI), Inconsolata (mono). Wrap headline diverifikasi ulang.
- Deploy: VPS sendiri — Docker standalone + Caddy + GHCR, satu replica, cache ISR di volume
  (ADR-0005).
- Publikasi: situs akan dipublikasikan; form contact tetap stub sampai ada keputusan pengiriman.

## Backlog (post-MVP)

- `/work` dan `/experience` index pages (SEO + navigasi).
- Pengiriman form contact nyata (Resend) + rate limit + email konfirmasi.
- TOC artikel sticky + progress indicator.
- Related articles berbasis tag.
- Newsletter (Buttondown/Resend) dengan double opt-in.
- Preview mode untuk draft (`/api/preview`).
- Search server-side jika artikel > 50.
- Print stylesheet untuk CV/project.
- View Transitions API untuk navigasi antar project.
- Gambar OG otomatis dengan cover asli.
- i18n (ID/EN) bila dibutuhkan.
- Komentar (kemungkinan tidak; jaga kesederhanaan).
