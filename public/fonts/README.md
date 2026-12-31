# Fonts

Semua font di-self-host sebagai `.woff2` di folder ini, dimuat lewat `next/font/local` di
`src/app/fonts.ts`. Tidak ada request ke Google Fonts atau CDN saat runtime.

| File | Family | Weight / style | Dipakai untuk |
| --- | --- | --- | --- |
| `Pagella-regular.woff2` | TeX Gyre Pagella | 400 normal | display, teks serif |
| `Pagella-bold.woff2` | TeX Gyre Pagella | 700 normal | headline, judul section, wordmark |
| `Pagella-italic.woff2` | TeX Gyre Pagella | 400 italic | kutipan (`blockquote`) |
| `Inconsolata-400.woff2` | Inconsolata | 400 normal | label mono, caption, meta |
| `Inconsolata-700.woff2` | Inconsolata | 700 normal | label mono tebal (jarang) |
| `Inter-Regular.woff2` | Inter | 400 normal | body, paragraf |
| `Inter-Medium.woff2` | Inter | 500 normal | meta value, link sekunder |
| `Inter-SemiBold.woff2` | Inter | 600 normal | action link, tombol |

Total ±460 KB. Subset Latin + simbol yang dipakai (panah `↗ ↓ →`, em dash, `©`, `·`).

## Kenapa bukan Palatino Linotype / Consolas

Desain memakai **Palatino Linotype** dan **Consolas**, keduanya font proprietary Microsoft.
Tidak boleh di-self-host di situs publik tanpa lisensi web. Penggantinya:

- **Palatino Linotype → TeX Gyre Pagella** — klon Palatino yang paling dekat secara metrik,
  lisensi GUST Font License (turunan GPL + font exception, aman untuk embedding web).
- **Consolas → Inconsolata** — humanist mono berlisensi OFL.
- **Inter** — tetap, karena desain memang memakai Inter dan lisensinya OFL.

Keputusan & alasannya: `docs/adr/0002-webfont-substitution.md`.

## Lisensi

| File | Lisensi |
| --- | --- |
| `LICENSE-TeXGyrePagella.txt` | GUST Font License — TeX Gyre Pagella |
| `LICENSE-Inconsolata.txt` | SIL Open Font License 1.1 — Inconsolata |
| `LICENSE-Inter.txt` | SIL Open Font License 1.1 — Inter |

Ketiganya mengizinkan redistribusi dan self-hosting web. Jangan menghapus file lisensi.

## Cara memakai

```ts
// src/app/fonts.ts
import localFont from "next/font/local";

export const serif = localFont({
  src: [
    { path: "../../public/fonts/Pagella-regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/Pagella-bold.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/Pagella-italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
  fallback: ["Palatino Linotype", "Palatino", "Georgia", "serif"],
  preload: false,
});

export const mono = localFont({
  src: [
    { path: "../../public/fonts/Inconsolata-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/Inconsolata-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
  fallback: ["Consolas", "ui-monospace", "Menlo", "monospace"],
  preload: false,
});

export const sans = localFont({
  src: [
    { path: "../../public/fonts/Inter-Regular.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/Inter-Medium.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/Inter-SemiBold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "sans-serif"],
  preload: false,
});
```

`preload: false` pada multi-file family mencegah Next mem-preload semua variasi. Preload manual
hanya yang dipakai di atas fold:

```tsx
// src/app/layout.tsx
<html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
  <head>
    <link rel="preload" href="/fonts/Pagella-bold.woff2" as="font" type="font/woff2" crossOrigin="" />
    <link rel="preload" href="/fonts/Inter-Regular.woff2" as="font" type="font/woff2" crossOrigin="" />
  </head>
```

`crossOrigin` wajib string kosong (bukan `"anonymous"`) agar font dipakai ulang dari preload.

## Token

```css
@theme {
  --font-display: var(--font-serif), "TeX Gyre Pagella", "Palatino Linotype", Palatino, Georgia, serif;
  --font-body: var(--font-sans), system-ui, "Segoe UI", sans-serif;
  --font-label: var(--font-mono), Inconsolata, Consolas, ui-monospace, monospace;
}
```

## Mengganti / menambah berat

1. Taruh file `.ttf`/`.otf` di folder sementara.
2. Subset (varian variable font di-instance dulu ke weight statis):

```bash
# static font
python -m fontTools.subset input.otf --output-file=public/fonts/name.woff2 \
  --flavor=woff2 --no-hinting \
  --unicodes='U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2190-21FF,U+2212,U+2215,U+FEFF,U+FFFD' \
  --layout-features='*'

# variable font → instance ke weight statis
python -m fontTools.varLib.instancer Input[wght].ttf wght=700 wdth=100 --output=name-700.ttf
```

3. Tambahkan entri `src` + `weight`/`style` di `src/app/fonts.ts`.
4. Hapus berat yang tidak dipakai — jangan menambah italic/bold "untuk nanti".