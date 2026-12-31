# 04 — Information Architecture

## Peta navigasi

```
/  (Landing)
├─ #work ──────────────▶ /work/[slug] ──────▶ /work/[nextSlug]
├─ #about ─────────────▶ /about
├─ #experience ────────▶ /experience/[slug]
├─ #journal ───────────▶ /blog ─────────────▶ /blog/[slug] ──────▶ /blog/[nextSlug]
└─ Get in touch ───────▶ /contact
```

Nav global (desktop, kanan tengah):

| Label | Tujuan | Aktif bila |
| --- | --- | --- |
| `WORK` | `/#work` | pathname `/` atau `/work/*` |
| `ABOUT` | `/about` | `/about` |
| `BLOG` | `/blog` | `/blog` atau `/blog/*` |
| `EXPERIENCE` | `/#experience` | `/experience/*` |
| `GET IN TOUCH` | `/contact` | `/contact` |

Kanan atas: label mono `PORTFOLIO — 2026` (di halaman detail tetap sama).
Kiri atas: wordmark `Gede Yoga` + mark `©` (tautan ke `/`).
Di landing, item nav yang mengarah ke anchor harus memakai `<Link href="/#work">` agar tetap bekerja
dari halaman detail. `aria-current` hanya untuk halaman, bukan anchor.

Mobile: wordmark + tombol `MENU` (44×44, tiga garis). Panel full-screen berisi 5 item nav besar
(serif 34px) + theme toggle + email. Esc menutup, fokus kembali ke tombol, scroll body dikunci.

## Landing `/`

Referensi: `landing-light.png`, `landing-dark.png`, `landing-mobile-light.png`.

| # | Section | Komponen | Isi | Anchor |
| --- | --- | --- | --- | --- |
| 0 | Header | `SiteHeader` | wordmark, nav, label portofolio | — |
| 1 | Hero | `features/profile/Hero` | kicker, h1, subhead, 2 action link, 3 meta, portrait + caption | — |
| 2 | Selected work | `features/work/WorkSection` | section heading, 3 `ProjectRow`, meta jumlah | `#work` |
| 3 | About | `features/profile/AboutTeaser` | label, heading, 2 paragraf, rule, toolkit | `#about` |
| 4 | Experience | `features/experience/ExperienceSection` | section heading + `FULL CV ↓`, 3 `ExperienceRow` | `#experience` |
| 5 | Journal | `features/journal/JournalSection` | section heading + `All articles →`, 3 `JournalCard` | `#journal` |
| 6 | CTA + Footer | `FooterCta` + `SiteFooter` | heading, email, link/tombol ke `/contact`, bar | — |

Detail penting:

- Hero memakai grid 3 kolom desktop: copy 470px, meta 240px, figure 320px. Mobile: 1 kolom,
  urutan kicker → h1 → subhead → actions → figure → meta.
- `Hero` meta adalah tiga pasangan label/value yang dipisah `Rule` (CURRENTLY, BASED, FOCUS).
- Work row desktop: `01` (mono) · judul 400px · tag `rowCategory` (`BOOKING` / `MARKETPLACE` / `BRAND SITE`) · deskripsi 380px · tahun · thumbnail 180×112.
  Mobile: index+tahun di baris atas, judul 30px, `rowCategory` mono, deskripsi 13px, thumbnail 350×210.
  Seluruh row adalah link (`<Link>` membungkus row) — jangan ada link ganda di dalamnya.
- Journal card desktop 432×483; image 432×260; body padding 20; title 27/112%; meta di bawah rule.
- Jumlah item di landing dibatasi 3 (bukan semua data). Batas ini konstanta `landingLimits` di
  `config/copy.ts` (dipakai query, bukan angka di JSX).

## Project detail `/work/[slug]`

Referensi: `project-detail-light.png`.

| # | Section | Isi |
| --- | --- | --- |
| 0 | Header | nav global |
| 1 | Page header | label kiri `01 — PROJECT` + `{kategori}` (`PROPERTY · HOSPITALITY`), badge kanan `{type}`, h1, dek, role, meta 5 kolom (TYPE, CLIENT, YEAR, DURATION, SCOPE) |
| 2 | Cover | gambar full-bleed 1440×480 + caption kiri (`FIG. 01 — PRIVATE VILLAS, UBUD`) & kanan (`USED BETWEEN GUESTS, ON A PHONE`) |
| 3 | Features | label `02 — FEATURES`, meta `06 CORE FEATURES`, grid 3×2: nomor + judul + deskripsi |
| 4 | Tech stack | label `03 — TECH STACK`, meta `CHOSEN FOR ITERATION SPEED, NOT NOVELTY`, baris: label mono, value, note |
| 5 | Gallery | label `04 — GALLERY`, meta `FIG. 02 — 04 · SELECTED SCREENS`, dua gambar setengah + satu full width, caption per gambar |
| 6 | Next project | `NEXT PROJECT` + judul + `→`, seluruh baris adalah link |
| 7 | CTA + Footer | sama seperti landing |

Aturan:

- `generateMetadata` memakai `project.seo` + fallback dari title/dek.
- `generateStaticParams` dari semua project `published`.
- Project tanpa cover tetap valid: tampilkan bidang `bg/raised` dengan rasio 3:1 dan caption.
- `nextProject` ditentukan oleh urutan `order` di data, wrap ke item pertama.
- Body project **tidak** memakai rich text; strukturnya field (`features`, `stack`, `gallery`)
  agar layout tetap konsisten.

## Experience detail `/experience/[slug]`

Referensi: `experience-detail-light.png`.

| # | Section | Isi |
| --- | --- | --- |
| 0 | Header | nav global |
| 1 | Page header | label kiri `EXPERIENCE / 01`, sublabel `BALI · FULL-TIME · 3 PEOPLE`, badge kanan `{type}`, h1, summary, `CURRENT ROLE` + role, meta (PERIOD, LOCATION, TYPE, TEAM) |
| 2 | Role history | label `01 — ROLE HISTORY`, meta `2 ROLES, ONE TEAM`, baris: periode · jabatan · deskripsi |
| 3 | Responsibilities | label `02 — RESPONSIBILITIES`, meta `04 AREAS OF WORK`, grid 2×2 |
| 4 | Highlights | label `03 — HIGHLIGHTS`, meta `WHAT CHANGED`, grid 3 |
| 5 | Tools | label `04 — TOOLS`, meta `DAILY WORK`, stack table |
| 6 | Gallery | label `05 — GALLERY`, meta `FIG. 05 — 07 · AT BALIMMO`, 3 gambar |
| 7 | CTA + Footer | sama |

- Jika `current: true`, label periode memakai `2023 — Now`; jika tidak, `2023 — 2024`.
- `roles` boleh kosong; section role history disembunyikan bila kosong (jangan render judul kosong).
- Section lain juga kondisional: `responsibilities`, `highlights`, `gallery`, `stack`.

## About `/about`

Referensi: `about-light.png`.

| # | Section | Isi |
| --- | --- | --- |
| 0 | Header | nav global |
| 1 | Intro | label `ABOUT / 01` + `{tagline}`, h1, intro 20px, portrait 420×520, 4 meta (BASED, SINCE, FOCUS, STATUS) |
| 2 | Who I am | label `01 — WHO I AM`, heading `Not the résumé version.`, 4 paragraf |
| 3 | How I work | label `02 — HOW I WORK`, meta `THREE HABITS`, 3 prinsip + 2 foto (`FIG. 02 — WORK, IN CONTEXT`, `FIG. 03 — BETWEEN RELEASES`) |
| 4 | Education | label `03 — EDUCATION`, 2 baris + `ELSEWHERE` (workshop & leadership) |
| 5 | CTA + Footer | sama |

- Halaman ini memakai `profile` (bukan collection) dan boleh di-cache 1 jam.
- Foto about memakai caption mono; jangan menaruh foto tanpa caption.

## Blog `/blog`

Referensi: `blog-light.png`.

| # | Section | Isi |
| --- | --- | --- |
| 0 | Header | nav global |
| 1 | Page header | label `BLOG / 01` + `NOTES ON BUILDING SOFTWARE`, h1 `Notes from the work, not the pitch.`, intro |
| 2 | Tools | search (label `SEARCH`, divider, placeholder `Try “calendar”, “Laravel”, “Postgres”`, count) + filter `ALL / ENGINEERING / PROCESS / TOOLING` |
| 3 | Post list | grid 3 `JournalCard` |
| 4 | CTA + Footer | sama |

Interaksi:

- `BlogTools` client component menerima `articles` ringkas (bukan body) dari server.
- Search mencocokkan title, dek, tags (case-insensitive); debounce 150ms; tidak perlu server request.
- Filter dan query disimpan di URL (`?q=&category=`) memakai `useSearchParams` + `router.replace`
  agar bisa di-share dan tombol back bekerja. Gunakan `scroll: false`.
- Hasil kosong: `No notes match “{q}”.` + tombol `Clear filters`.
- Count “3 ARTICLES” mengikuti hasil filter, bukan total.
- Tanpa pagination di MVP (3 artikel). Jika > 24, tambahkan “Load more” dengan cursor; jangan
  mengubah layout grid.

## Contact `/contact`

Tambahan di luar desain FigCraft (ADR-0004). Bangun dari design system yang ada.

| # | Section | Isi |
| --- | --- | --- |
| 0 | Header | nav global, `GET IN TOUCH` aktif |
| 1 | Page header | label `CONTACT`, h1 `Let's build something worth keeping.`, intro + email langsung |
| 2 | Form | Name, Subject, Email, Message |
| 3 | Footer | tanpa `FooterCta` (karena form sudah CTA), cukup `SiteFooter` |

Form spec:

| Field | Type | Validasi | Catatan |
| --- | --- | --- | --- |
| `name` | `text` | 2–80 char | `autoComplete="name"` |
| `subject` | `text` | 3–120 char | `autoComplete="off"` |
| `email` | `email` | format email, ≤ 254 | `autoComplete="email"`, `inputMode="email"` |
| `message` | `textarea` | 20–2000 char | `rows={6}`, counter opsional |

Aturan:

- Server Action + `useActionState`; validasi Zod **di server**, bukan hanya client.
- Error inline per field dengan `aria-describedby` dan `aria-invalid`; ringkasan error di atas
  form memakai `role="alert"`.
- Label nyata (bukan placeholder-only), mono uppercase; input bergaris 1px, sudut 0.
- Tombol submit menampilkan `pending` (label `Sending…` + `disabled`), bukan spinner.
- **Mode stub**: setelah validasi, action mengembalikan sukses palsu dengan copy jelas
  `Thanks — form is not connected yet.` Jangan sembunyikan status ini.
- Sukses nyata nanti: reset field + pesan `Thanks, I'll reply within two working days.`
- Honeypot field tersembunyi (`website`) sudah disiapkan untuk fase pengiriman.
- Tidak ada captcha di fase stub.
- Sisi kanan (desktop): email `mailto:`, lokasi, dan social links dari `profile`.

## Article `/blog/[slug]`

Referensi: `article-light.png`.

| # | Section | Isi |
| --- | --- | --- |
| 0 | Header | nav global |
| 1 | Article header | label `ARTICLE — 01`, baris mono `{category} · {reading}` dan `{format} · {year}`, h1 88px, dek, author, meta 5 kolom (PUBLISHED, READING, TAGS, FORMAT, LOCATION) |
| 2 | Hero | gambar 1440×560 + caption kiri/kanan |
| 3 | Body | `Prose` max 700px, intro, paragraf, h2, blockquote, h2, list, closing |
| 4 | Author card | avatar 56, “Written by …”, bio, email |
| 5 | Next article | label + judul + arrow |
| 6 | CTA + Footer | sama |

Body blocks yang didukung (lihat `05-data-contracts.md`):

| Block | Render |
| --- | --- |
| `paragraph` | `<p>` |
| `heading` | `<h2>` (level 2; tidak boleh h1) |
| `quote` | `<blockquote>` + `<p>` |
| `list` | `<ul>` / `<ol>` dengan item string |
| `image` | `Figure` + caption |
| `callout` | `<aside>` dengan border kiri 1px accent |
| `divider` | `<hr>` |

Aturan:

- Reading time dihitung dari body saat build (200 wpm), bukan field manual — kecuali API sudah
  menyediakannya; maka validasi dan pakai nilai API.
- Anchor heading otomatis (`slugify`) + `scroll-mt` agar tidak tertutup header.
- Tautan internal di body dirender dengan `next/link`; eksternal dengan `rel`.
- `dateModified` wajib ada; jika API tidak mengirim, fallback ke `publishedAt`.

## Responsive rules

| Elemen | < 640 | 640–1023 | ≥ 1024 |
| --- | --- | --- | --- |
| Page margin | 20px | 32px | 48px |
| Hero | 1 kolom, figure sebelum meta | 2 kolom | 3 kolom |
| Section heading | 34px | 40px | 52px |
| Work row | stacked + thumb full | stacked | 5 kolom baris |
| Journal grid | 1 kolom | 2 kolom | 3 kolom |
| Features | 1 kolom | 2 kolom | 3 kolom |
| Stack table | label di atas value | 2 kolom | 3 kolom |
| Gallery | 1 kolom | 2 kolom | 2+1 |
| Footer CTA | heading 40, tombol full width | 64 | 84 |
| Nav | hamburger | hamburger | inline |

## Empty / error / loading states

| Situasi | Tampilan |
| --- | --- |
| `/blog` filter kosong | pesan + reset; tetap mempertahankan tools |
| Project/experience/article slug tidak ada | `not-found.tsx`: “That page isn’t here.” + link `Back to work` / `Back home` |
| API error saat runtime | `error.tsx`: “Something went wrong loading this page.” + `Try again` |
| Data optional kosong | section tidak dirender; tidak ada heading menggantung |
| Gambar gagal | kotak rasio tetap, caption tetap; tidak ada ikon broken |
| Build tanpa data | build gagal dengan pesan jelas (bukan halaman kosong) |
| Form contact invalid | error inline per field + ringkasan `role="alert"` |
| Form contact sukses (stub) | `Thanks — form is not connected yet.` (status jelas, bukan sukses palsu) |

## Metadata per halaman (ringkas)

| Route | Title | Description sumber |
| --- | --- | --- |
| `/` | `Gede Yoga — Fullstack developer in Bali` | `profile.headline` / `intro` |
| `/about` | `About — Gede Yoga` | `profile.about.seoDescription` |
| `/work/[slug]` | `{project.title} — Selected work — Gede Yoga` | `project.seo.description` |
| `/experience/[slug]` | `{company}, {role} — Experience — Gede Yoga` | `experience.summary` |
| `/blog` | `Notes on building software — Gede Yoga` | `blog.intro` |
| `/blog/[slug]` | `{article.title} — Gede Yoga` | `article.dek` |
| `/contact` | `Contact — Gede Yoga` | `Let's build something worth keeping. Available for select projects in Bali.` |

Detail lengkap + JSON-LD ada di [`06-seo.md`](./06-seo.md).
