# ADR-0002 — Open-licensed fonts (TeX Gyre Pagella, Inconsolata, Inter)

- **Status:** Accepted — siap deploy publik
- **Date:** 2026-11-15
- **Deciders:** Gede Yoga (design + engineering)
- **Related:** [`03-design-system.md`](../03-design-system.md), [`02-architecture.md`](../02-architecture.md),
  `public/fonts/README.md`

## Context

Desain memakai:

- **Palatino Linotype Bold** untuk display/headline (108px, tracking −2.5%).
- **Consolas Regular** untuk label mono (9–10px, uppercase, tracking 6–14%).
- **Inter** untuk UI/body.

Palatino Linotype dan Consolas adalah **font sistem Windows** yang berlisensi **proprietary**
(Microsoft / Linotype). Menaruhnya sebagai `.woff2` diagonal di `public/` tidak punya izin
redistribusi — itu blocker hukum untuk situs publik.

Alternatif "biarkan sebagai `font-family` sistem saja" juga tidak layak: pengunjung macOS/Linux/
Android/iOS akan melihat font berbeda dan layout bergeser (parity desain hilang).

## Decision

1. Ganti dengan font berlisensi terbuka yang secara metrik paling dekat:

   | Desain | Pengganti | Lisensi |
   | --- | --- | --- |
   | Palatino Linotype | **TeX Gyre Pagella** | GUST Font License |
   | Consolas | **Inconsolata** | SIL OFL 1.1 |
   | Inter | **Inter** (tetap) | SIL OFL 1.1 |

2. Self-host sebagai `.woff2` di `public/fonts/` (sudah di-subset), dimuat via `next/font/local`
   di `src/app/fonts.ts`.
3. Variabel CSS: `--font-serif` (Pagella), `--font-sans` (Inter), `--font-mono` (Inconsolata).
   Kelas utility: `font-display`, `font-body`, `font-label`.
4. Preload hanya `Pagella-bold.woff2` + `Inter-Regular.woff2` (<link rel="preload">), sisanya
   `display: swap` tanpa preload.
5. Palatino Linotype / Consolas tetap ditulis di fallback stack, tetapi **tidak diunduh**:
   `"TeX Gyre Pagella", "Palatino Linotype", Palatino, Georgia, serif`.
6. Tidak memakai Google Fonts CDN — tidak ada request pihak ketiga.
7. Ukuran, tracking, dan line-height **tidak diubah**. Toleransi penyimpangan line break: diterima,
   diversifikasi lewat review screenshot (lihat "Verifikasi").

File yang dipakai:

| File | Family | Weight |
| --- | --- | --- |
| `Pagella-regular.woff2` | TeX Gyre Pagella | 400 |
| `Pagella-bold.woff2` | TeX Gyre Pagella | 700 |
| `Pagella-italic.woff2` | TeX Gyre Pagella | 400 italic |
| `Inconsolata-400.woff2` | Inconsolata | 400 |
| `Inconsolata-700.woff2` | Inconsolata | 700 |
| `Inter-Regular.woff2` | Inter | 400 |
| `Inter-Medium.woff2` | Inter | 500 |
| `Inter-SemiBold.woff2` | Inter | 600 |

Total ±460 KB (dari 446 KB sebelumnya).

## Konsekuensi

**Positif**

- Boleh dipublikasikan — nol risiko lisensi.
- Parity lintas OS untuk ketiga family (tidak bergantung font sistem).
- Tidak ada request ke pihak ketiga; semua font satu origin.
- Karakter visual tetap editorial serif karena Pagella adalah klon Palatino.

**Negatif / risiko**

- **Pagella ≠ Palatino Linotype persis.** Lebar huruf dan berat sedikit berbeda → line break
  di headline 108px dan CTA 84px bisa bergeser. Diterima; diverifikasi lewat screenshot.
- Pagella punya x-height sedikit lebih kecil → teks serif tampak lebih ringan pada ukuran kecil.
  Jika mengganggu, naikkan `font-weight` 400 → 500 hanya di style Body serif (bukan global).
- Inconsolata lebih ringan dari Consolas di 9–10px; tracking +6% untuk Label SM tetap dipakai,
  evaluasi apakah perlu +8%.
- Font variable di-instance ke weight statis → file lebih kecil tapi tidak bisa
  `font-variation-settings` di masa depan. Bila butuh, tambahkan file variable dan tambahkan
  ke `fonts.ts`.

## Verifikasi

- `next build` tidak memuat font dari domain eksternal.
- DevTools Network: hanya `/fonts/*.woff2`.
- `document.fonts.check("700 108px 'TeX Gyre Pagella'")` → `true`.
- Bandingkan hero 108px, section heading 52px, footer CTA 84px dengan
  `docs/assets/design/landing-light.png`; catat penyimpangan line break di PR.
- Lighthouse: tidak ada "text remains visible during webfont load" yang gagal.
- Google Fonts tidak muncul di `next.config.ts` / `layout.tsx`.

## Follow-up

- [ ] Screenshot review setelah slicing hero: cocokkan wrap headline dengan desain; jika pecah,
      sesuaikan `max-width` paragraf (bukan menambah tracking global).
- [ ] Evaluasi apakah Label SM butuh tracking +8% (Inconsolata lebih ringan dari Consolas).
- [ ] Jika kelak membeli lisensi web Palatino + Consolas, cukup ganti file di `public/fonts/` dan
      entri `src` di `fonts.ts` — komponen tidak berubah.