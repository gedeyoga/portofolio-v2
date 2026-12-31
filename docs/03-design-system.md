# 03 — Design System

Sumber: FigCraft **Portfolio Landing — Gede Yoga**.
Token di bawah diambil dari variable collections `Color`, `Space`, `Size` dan hasil export Tailwind.
Referensi visual: [`assets/design/`](./assets/design/).

## Prinsip visual

1. **Editorial, bukan UI kit.** Tipografi serif besar, garis 1px, ruang kosong, tanpa shadow.
2. **Sudut 0.** Semua kotak, tombol, gambar, input bersudut siku. Tidak ada `rounded-*`.
3. **Dua lapis warna.** Permukaan (`bg`) dan tinta (`fg`); aksen hanya untuk label, link, dan status.
4. **Garis adalah struktur.** `Rule` memisahkan section dan baris; bukan dekorasi.
5. **Mono untuk metadata.** Inconsolata (self-host), uppercase, tracking lebar, ukuran 9–10px.
6. **Foto sebagai bukti.** Potret hero grayscale; foto project/gallery berwarna natural.
7. **Hanya satu aksen.** Tidak ada warna status merah/hijau di UI publik.

## Token warna

Nama token mengikuti FigCraft, bukan nama Tailwind default.

| Token | Light | Dark | Pemakaian |
| --- | --- | --- | --- |
| `bg/default` | `#F2F2EF` | `#0B0B0C` | Latar halaman |
| `bg/raised` | `#FFFFFF` | `#121214` | Permukaan di atas latar (jarang) |
| `fg/default` | `#111214` | `#F3F1EA` | Judul, teks utama |
| `fg/muted` | `#3F4145` | `#B4B4AE` | Paragraf, deskripsi |
| `fg/subtle` | `#6D6D69` | `#8C8C86` | Metadata, caption, label sekunder |

> Catatan AA (2026-11-16): nilai light disesuaikan 2 level dari `#6F6F6B` agar kontras aktual
> 4.6:1 (audit axe menemukan 4.49:1). Dark tidak berubah.
| `fg/accent` | `#1D3A8F` | `#8CA6E8` | Label section, link, email |
| `line/default` | `#D6D5CE` | `#26262A` | Garis & border |
| `line/strong` | `#B8B7AE` | `#3A3A37` | Garis hover/aktif (opsional) |
| `line/section` | `#D6D5CE` | `#26262A` | Pembatas section |

Kontras: `fg/default` di `bg/default` ≈ 16:1; `fg/muted` ≈ 9:1; `fg/subtle` ≈ 4.6:1
(hanya untuk teks ≥ 14px atau non-esensial); `accent` ≈ 8:1. Jangan menurunkan opasitas teks
di bawah 0.8 untuk body copy.

## Token spacing

Skala asli FigCraft tidak sepenuhnya kelipatan 4. **Jangan membulatkan**; parity lebih penting.

| Token | Nilai | Token | Nilai |
| --- | --- | --- | --- |
| `space/1` | 4px | `space/8` | 52px |
| `space/2` | 8px | `space/9` | 56px |
| `space/3` | 12px | `space/10` | 64px |
| `space/4` | 16px | `space/11` | 72px |
| `space/5` | 22px | `space/12` | 84px |
| `space/6` | 28px | `space/3-xs` | 3px |
| `space/7` | 40px | `space/10-xs` | 10px |
| `space/14` | 14px | `space/26` | 26px |
| `space/24` | 24px | `space/32` | 32px |
| `space/80` | 80px | | |

Gunakan varian bernama untuk pemakaian berulang:

- `--space-section-y: 56px` (section standar), `--space-section-y-lg: 84px` (hero)
- `--space-section-x: 48px` (desktop), `20px` (mobile)
- `--space-stack-sm: 12px`, `--space-stack-md: 22px`, `--space-stack-lg: 28px`

## Token ukuran & layout

| Token | Nilai | Catatan |
| --- | --- | --- |
| `page/frameWidth` | 1440px | Lebar acuan desain |
| `page/maxWidth` | 1344px | Konten maksimum (1440 − 2×48) |
| `container/about` | 744px | Paragraf about (utility `max-w-about`) |
| `page/margin` | 48px | Desktop; 20px mobile |
| `rule/height` | 1px | Semua garis |
| `stroke/hairline` | 1px | Border tombol/input |

Grid: 12 kolom, gutter 24px, margin 48px (≥1024px) / 20px (<640px).
Tidak ada `max-width` lain selain `1344px`; teks panjang dibatasi per komponen
(body artikel 700px, dek 700px, paragraf about 744px).

Breakpoint implementasi:

| Nama | Min width | Perilaku |
| --- | --- | --- |
| base | 0 | Mobile 390, 1 kolom, margin 20 |
| `sm` | 480px | 1 kolom, tipografi naik sedikit |
| `md` | 768px | 2 kolom untuk grid kecil, hero meta 3 kolom |
| `lg` | 1024px | Nav desktop, 3 kolom journal/features, margin 48 |
| `xl` | 1280px | Layout penuh |
| `2xl` | 1440px | Konten 1344, sisa margin |

## Tipografi

Font: lihat ADR-0002. Peran desain (semua di-self-host):

| Peran | Family | Utility kelas |
| --- | --- | --- |
| Display / serif | TeX Gyre Pagella | `font-display` |
| Body / sans | Inter | `font-body` |
| Label / mono | Inconsolata | `font-label` |

| Style | Desain (figma) | Desktop | Mobile | Weight | Line-height | Tracking |
| --- | --- | --- | --- | --- | --- | --- |
| Display XL | Hero h1 | 108px | 46px | 700 | 92% / 94% | −2.5% |
| Display LG | Footer CTA | 84px | 40px | 400 | 96% | −1.5% |
| Display MD | About heading | 64px | 34px | 700 | 96% | −2% |
| Display SM | Section heading | 52px | 34px | 700 | 100% | −1.5% |
| Page title | Project/experience title | 140px | 56px | 700 | 92% | −2.5% |
| Article title | Article h1 | 88px | 38px | 700 | 98% | −2% |
| Card title | Journal card | 27px | 24px | 700 | 112% | −1.2% |
| Lead | Dek / intro | 20px | 17px | 400 | 155% | 0 |
| Body | Paragraf | 16px | 15px | 400 | 170% | 0 |
| Body SM | Deskripsi row | 14px | 14px | 400 | 160% | 0 |
| Caption | Dek card, caption | 13px | 13px | 400 | 160% | 0 |
| UI | Tombol/link/meta value | 14px | 14px | 500/600 | 150% | 0 |
| Wordmark | Logo | 21px | 21px | 700 | 150% | −1% |
| Label | Section label | 10px | 10px | 400 | 150% | +14% (mobile +12%) |
| Label SM | Fig caption/kategori | 9px | 9px | 400 | 150% | +6% |

Aturan:

- Maksimal **dua family** terlihat sekaligus (serif + sans), mono hanya untuk label.
- `text-transform: uppercase` hanya untuk label mono dan wordmark mark; teks asli tetap di DOM
  agar screen reader membacanya normal.
- Jangan memakai `font-bold` Tailwind langsung; gunakan kelas style (`text-display-xl`, dst).
- Fluid type memakai `clamp()` dengan batas atas = nilai desktop dan batas bawah = nilai mobile.
  Contoh: `font-size: clamp(2.875rem, 1.4rem + 5.9vw, 6.75rem)`.
- Angka metadata memakai tabular numerals bila sejajar (`font-variant-numeric: tabular-nums`).

## CSS token (Tailwind v4)

`src/styles/tokens.css`:

```css
@import "tailwindcss";

@theme {
  --color-bg-default: #f2f2ef;
  --color-raised: #ffffff;
  --color-fg-default: #111214;
  --color-muted: #3f4145;
  --color-subtle: #6d6d69;
  --color-accent: #1d3a8f;
  --color-line-default: #d6d5ce;
  --color-strong: #b8b7ae;
  --color-section: #d6d5ce;

  --font-display: var(--font-serif), "TeX Gyre Pagella", "Palatino Linotype", Palatino, Georgia, serif;
  --font-body: var(--font-sans), system-ui, "Segoe UI", sans-serif;
  --font-label: var(--font-mono), Inconsolata, Consolas, ui-monospace, monospace;

  --spacing-1: 4px;
  --spacing-2: 8px;
  --spacing-3: 12px;
  --spacing-4: 16px;
  --spacing-5: 22px;
  --spacing-6: 28px;
  --spacing-7: 40px;
  --spacing-8: 52px;
  --spacing-9: 56px;
  --spacing-10: 64px;
  --spacing-11: 72px;
  --spacing-12: 84px;
  --spacing-3xs: 3px;
  --spacing-xs: 10px;
  --spacing-sm: 14px;
  --spacing-2xl: 26px;
  --spacing-3xl: 32px;
  --spacing-5xl: 80px;

  --radius-none: 0px;
}

[data-color="Dark"] {
  --color-bg-default: #0b0b0c;
  --color-raised: #121214;
  --color-fg-default: #f3f1ea;
  --color-muted: #b4b4ae;
  --color-subtle: #8c8c86;
  --color-accent: #8ca6e8;
  --color-line-default: #26262a;
  --color-strong: #3a3a37;
  --color-section: #26262a;
}
```

> Catatan Tailwind v4: token `--color-*` otomatis menghasilkan utility `bg-*`, `text-*`, `border-*`.
> Token `--spacing-*` menghasilkan `p-*`, `gap-*`, `m-*`. Jangan menambah warna di luar daftar ini.
> Nama utility yang dipakai di komponen: `bg-bg-default`, `bg-raised`, `text-fg-default`,
> `text-muted`, `text-subtle`, `text-accent`, `border-line-default`, `border-strong`, `border-section`.

## Komponen & varian

Legend: **S** = server, **C** = client, **V** = varian.

### Primitives (`components/ui`)

| Komponen | Varian / props | Catatan |
| --- | --- | --- |
| `Container` | `size: content \| prose \| full` | 1344 / 700 / 100%; margin 20/48 |
| `Section` | `spacing: hero \| default \| compact \| none`, `as` | padding vertikal + horizontal |
| `Label` | `tone: accent \| subtle \| muted \| inherit`, `size: md \| sm` | mono, uppercase, tracking |
| `SectionIntro` | `align: start \| between` | label + judul + intro singkat; dipakai page header non-detail |
| `Rule` | `inset: page \| container \| none` | 1px, `line/default` |
| `ActionLink` | `variant: inline-primary \| inline-secondary \| button`, `external?` | arrow `↗`/`↓` `aria-hidden` |
| `MetaList` / `MetaItem` | `orientation: row \| stack` | label + value + rule |
| `Figure` | `ratio: portrait \| cover \| wide \| square`, `priority?` | `<figure>` + `<figcaption>` |
| `Prose` | — | styling artikel: h2, p, ul, ol, blockquote, hr, a |
| `Tag` | `selected?`, `as: button \| span` | filter blog & badge tipe project |
| `Arrow` | `direction: right \| up-right \| down` | glyph, `aria-hidden` |
| `Field` | `label, hint?, error?, required?` | label mono + input/textarea; border 1px, sudut 0 |
| `SubmitButton` | `pending?` | label berubah `Sending…`, `disabled` saat pending |

### Layout (`components/layout`)

| Komponen | Client? | Detail |
| --- | --- | --- |
| `SiteHeader` | S | sticky? **Tidak** — desain statis. Border bawah 1px. |
| `PrimaryNav` | S | 5 item, gap 26px, label mono 10px, `aria-current` |
| `MobileMenu` | C | tombol hamburger, panel full-screen, focus trap, Esc, lock scroll |
| `ThemeToggle` | C | ikon teks `LIGHT`/`DARK` atau glyph; `aria-pressed`; tampil di header semua lebar & panel mobile |
| `FooterCta` | S | label kiri/kanan, heading 84px, email link, tombol |
| `SiteFooter` | S | bar 54px: copyright, social, made in Bali |

### Domain sections (`components/sections`)

| Komponen | Varian | Struktur |
| --- | --- | --- |
| `SectionHeading` | `size: sm \| md`, `meta?` | label di atas, judul, meta kanan bawah |
| `PageHeader` | `kind: project \| experience \| article \| blog \| about` | shell + slot; jangan satu komponen monolitik |
| `ProjectRow` | — | index · title+client · rowCategory · description · year · thumb 180×112 |
| `ExperienceRow` | — | period · company+role · description |
| `JournalCard` | — | image 432×260 · category · title 27 · dek · rule · date/read |
| `FeatureGrid` | `columns: 2 \| 3` | judul + deskripsi, bernomor |
| `StackTable` | — | label mono · value · note, dipisah rule |
| `Gallery` | `layout: duo \| full \| trio` | figure + caption |
| `NextUp` | `kind: project \| article` | label `NEXT PROJECT` + judul + arrow |
| `ContactForm` | — | 4 field + tombol; client; lihat ADR-0004 |

### State wajib

| State | Perilaku visual |
| --- | --- |
| hover link | underline muncul / warna ke `accent` / arrow bergeser 2px |
| focus-visible | outline 2px `accent`, offset 2px; tidak dihapus |
| current nav | `aria-current="page"` + warna `fg/default` vs `subtle` |
| disabled | tidak dipakai di UI publik |
| loading | skeleton hanya untuk route dinamis; tanpa spinner |
| empty | heading + satu kalimat + reset filter |
| error | pesan singkat + tombol coba lagi |

## Motion

- Durasi 150–200ms, easing `cubic-bezier(0.2, 0, 0, 1)`.
- Hanya `opacity`, `transform` (≤ 4px), dan `text-decoration`/`background-color`.
- Tidak ada parallax, scroll-jacking, atau animasi masuk per section.
- `@media (prefers-reduced-motion: reduce)` → durasi 0.
- Mobile menu boleh fade + slide 8px; tidak lebih.

## Aksesibilitas

- Target WCAG 2.2 AA.
- Target sentuh minimum 44×44px untuk nav mobile, tombol, dan filter.
- Skip link ke `#main` sebagai elemen pertama.
- Satu `<h1>` per halaman; heading tidak melompat level.
- `nav` diberi `aria-label`; section besar `aria-labelledby`.
- Gambar konten punya alt deskriptif; foto dekoratif `alt=""`.
- Tanggal artikel memakai `<time dateTime="...">`.
- Link eksternal: `target="_blank"` + `rel="noopener noreferrer"` + teks tersembunyi "(opens in new tab)".
- Form pencarian: `<label class="sr-only">`, `type="search"`, `aria-describedby` untuk hint.
- Filter kategori: `aria-pressed` atau `role="tab"` yang konsisten; jangan dua-duanya.
- Warna bukan satu-satunya penanda state (selected filter punya border + fill).
- Fokus tidak boleh terjebak di belakang mobile menu.

## Aturan parity desain

**Boleh:**

- `clamp()` untuk tipografi fluid.
- Menambah breakpoint tengah selama mengikuti grid dan token.
- Menambah state yang tidak digambar (empty, error, focus) dengan gaya yang konsisten.

**Tidak boleh:**

- Mengubah nilai token, menambah warna baru, atau memakai hex langsung.
- Membulatkan spacing/ukuran font desain.
- Menambah shadow, gradient, radius, atau border > 1px.
- Mengubah copy konten dari desain tanpa persetujuan (kecuali dummy data).
- Menambah ikon dekoratif di luar glyph panah yang sudah dipakai.
- Mengubah urutan section landing.

`components/seo/json-ld.tsx` adalah satu-satunya komponen yang memakai
`dangerouslySetInnerHTML`; payload sudah disanitasi di `lib/seo/json-ld.ts`.

**Halaman tanpa desain (`/contact`):** hanya boleh memakai primitive dan pola yang sudah ada
(`Field`, `SubmitButton`, `Section`, `Rule`, `Label`). Tidak ada gaya baru; jika pola belum ada,
tambahkan sebagai primitive di `components/ui` dan catat di dokumen ini.

**Jika ragu:** buka screenshot di `assets/design/`, ukur di FigCraft, dan catat penyimpangan di PR.
