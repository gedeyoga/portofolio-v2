# 09 — Motion & Interaction Plan

Status: **M1–M3 selesai diimplementasikan**; M4 (`<ViewTransition>`) tetap usulan dan butuh sign-off.
Disusun 2026-11-16.
Sumber visual: FigCraft `Portfolio Landing — Gede Yoga`. Aturan binding ada di `AGENTS.md` dan
`03-design-system.md` bagian Motion; dokumen ini hanya merinci *bagaimana* menerapkannya.

## 1. Hasil riset (ringkas)

| Sumber | Temuan yang relevan |
| --- | --- |
| [W3C WCAG 2.2 — SC 2.3.3](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions) | Animasi dari interaksi harus bisa dimatikan; motion yang tidak esensial (parallax, scroll-reveal) paling sering menyebabkan masalah vestibular. |
| [W3C C39 — prefers-reduced-motion](https://www.w3.org/WAI/WCAG22/Techniques/css/C39) | `prefers-reduced-motion` adalah teknik yang diterima untuk memenuhi SC 2.3.3. |
| [Chrome for Developers — Motion](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion) | **Jangan** memakai `animation-duration: 0.01ms !important` global. Pakai `@media (prefers-reduced-motion: no-preference)` untuk gerak, dan **biarkan transisi warna/opasitas tetap aktif** saat reduced motion. |
| [Designify — Micro-interactions](https://designify.design/blog/micro-interactions-web-design) (2026) | 100ms untuk warna/opasitas, 150–200ms untuk nudge/toggle, jarak 2–8px, ease-out untuk masuk, focus-visible harus setara hover. |
| [Fei Hu — Interfaces that feel better](https://fei.io/lab/interfaces-that-feel-better) (2026) | Transitions lebih baik daripada keyframes untuk state interaktif (bisa di-retarget saat dibatalkan). Jangan `transition: all`; sebutkan propertinya. |
| [Next.js — Designing view transitions](https://nextjs.org/docs/app/guides/view-transitions) | React 19.3 + Next 16 punya `<ViewTransition>` bawaan, tanpa library. namun ini progressive enhancement dan perlu perlakuan reduced-motion tersendiri. |

Kesimpulan: untuk situs ini, **CSS transitions saja sudah cukup**. Tidak perlu GSAP, Framer Motion,
atau library animasi lain. Tidak ada animasi autoplay, jadi tidak perlu kontrol pause/stop (WCAG 2.2.2).

## 2. Motion contract (aturan main)

1. **CSS-only.** Tanpa dependency baru. Tanpa `requestAnimationFrame`, tanpa library.
2. **Durasi:** `--motion-fast: 150ms` untuk hampir semua feedback; `--motion-base: 200ms` hanya untuk
   perubahan permukaan besar (tema). Tidak ada animasi > 200ms.
3. **Easing:** `--ease-out: cubic-bezier(0.2, 0, 0, 1)`. Tidak ada linear, elastic, atau overshoot.
4. **Properti yang boleh:** `opacity`, `transform` (maksimal **translate 2px**, khusus menu 8px),
   `background-color`, `border-color`, `color`, `text-decoration-color`.
   Dilarang: `width`, `height`, `margin`, `top`, `box-shadow`, `filter`, `transition: all`.
5. **Trigger:** `:hover`, `:focus-visible`, `:active`, perubahan state (`aria-pressed`, `data-color`).
   **Tidak ada** animasi saat halaman dibuka, scroll-linked motion, atau reveal per section.
6. **Parity keyboard:** apa pun yang terjadi di `:hover` harus terjadi di `:focus-visible`, ditambah
   outline 2px `accent` offset 2px (sudah ada global).
7. **Reduced motion:** gerak (transform) hanya di dalam `@media (prefers-reduced-motion: no-preference)`.
   Transisi warna/opasitas tetap berjalan agar feedback tidak hilang.
8. **Jangan pakai motion sebagai satu-satunya penanda state.** Filter selected tetap punya border +
   fill + `aria-pressed`; error tetap berupa teks + `aria-invalid`.

## 3. Efek yang dipilih

| # | Efek | Lokasi | Trigger | Properti & durasi | Reduced motion |
| --- | --- | --- | --- | --- | --- |
| 1 | Underline tumbuh dari kiri | `ActionLink` inline, nav, email footer/contact/author | hover / focus | `transform: scaleX(0→1)` pada `::after`, 150ms | Tetap terlihat (langsung `scaleX(1)`), tanpa transisi |
| 2 | Arrow nudge 2px | `Arrow` di `ActionLink`, `NextUp` | hover / focus induk | `translateX(2px)`, 150ms | Tidak bergerak; warna accent tetap berubah |
| 3 | Warna teks settle | nav, wordmark, link kartu | hover / focus | `color: subtle → fg-default`, 150ms | Tetap (warna bukan motion) |
| 4 | Tekan tombol | `SubmitButton`, `ThemeToggle`, close menu | `:active` | `translateY(1px)` + `opacity: .9`, 150ms | Hanya opasitas |
| 5 | Pilih filter | `Tag` di `/blog` | klik | `background-color` + `border-color`, 150ms | Tetap |
| 6 | Fokus field | `Field` | focus / error | `border-color`, 150ms; pesan error `opacity`, 150ms | Error langsung terlihat |
| 7 | Hover baris/kartu | `ProjectRow`, `ExperienceRow`, `JournalCard` | hover / focus | `border-color → strong`, `color judul → accent`, 150ms | Tetap |
| 8 | Ganti tema | `<body>` + permukaan | toggle | `background-color` + `color`, 200ms | Tetap (ini feedback, bukan dekorasi) |
| 9 | Menu mobile masuk | `#mobile-menu-panel` | buka | `opacity 0→1` + `translateY(8px→0)`, 150ms ease-out | Langsung tampil |
| 10 | Pending form | `SubmitButton` | submit | label jadi `Sending…` + `disabled` | Tetap (tanpa spinner) |

Catatan desain:

- **Menu mobile ditutup instan**, tidak dianimasikan. Panel memakai atribut `hidden`; menunda
  `hidden` sampai animasi selesai berisiko menjebak fokus dan sudah terbukti menyebabkan bug
  navigasi sebelumnya. Buka saja yang dianimasikan.
- Underline `::after` hanya dipakai untuk link pendek satu baris. Untuk teks yang bisa wrap
  (mis. email panjang di HP), pakai `text-decoration-color` instead of pseudo-element agar tidak
  putus di baris terakhir.
- Tidak ada efek pada gambar (zoom, parallax, grayscale transisi) — foto sudah grayscale di sumber
  dan desain melarang filter tambahan.

## 4. Efek yang sengaja DITOLAK

| Efek | Alasan |
| --- | --- |
| Parallax, scroll-reveal per section, stagger list | Dilarang eksplisit di `03-design-system.md`; risiko WCAG 2.3.3 |
| Card lift 6px + shadow | Shadow dilarang; jarak > 4px di luar budget |
| Image zoom `scale(1.08)` | Mengubah persepsi foto, tidak ada di FigCraft |
| Button fill slide / gradient shift | Gradient dilarang; terlalu “template” |
| Spinner berputar | `loading.tsx` sudah pakai skeleton garis; spinner menyembunyikan status |
| Cursor follower, magnetic button, text scramble | Motion dekoratif, tidak membantu tugas |
| Elastic/bounce easing | Tidak sesuai karakter editorial yang tenang |

## 5. Implementasi teknis

### File baru / diubah

- **Baru:** `src/styles/motion.css` — berisi class utilitasmotion:
  `.motion-underline`, `.motion-arrow`, `.motion-press`, `.motion-surface`, `.motion-menu-open`.
  Di-import dari `src/app/globals.css` **setelah** `typography.css`.
- **`src/app/globals.css`** — hapus blok global:
  ```css
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { animation-duration: 0.01ms !important; ... }
  }
  ```
  ganti dengan pendekatan opt-in per aturan (lihat prinsip 7). `scroll-behavior: smooth` tetap
  dibungkus `prefers-reduced-motion: no-preference`.
- **Komponen:** `action-link.tsx` (tambah `group` + class underline), `arrow.tsx`,
  `submit-button.tsx`, `tag.tsx`, `field.tsx`, `mobile-menu.tsx`, `site-header.tsx`,
  `site-footer.tsx`, `footer-cta.tsx`, `project-row.tsx`, `experience-row.tsx`,
  `journal-card.tsx`, `next-up.tsx`, `prose.tsx` (link dalam artikel).
- **Tidak ada** perubahan pada content layer, skema, atau struktur route.

### Contoh pola (bukan copy-paste final)

```css
/* src/styles/motion.css */
.motion-underline {
  text-decoration-line: underline;
  text-decoration-color: transparent;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;
  transition: text-decoration-color var(--motion-fast) var(--ease-out);
}
.motion-underline:hover,
.motion-underline:focus-visible {
  text-decoration-color: currentColor;
}

@media (prefers-reduced-motion: no-preference) {
  .motion-arrow {
    transition: transform var(--motion-fast) var(--ease-out);
  }
  .group:hover .motion-arrow,
  .group:focus-visible .motion-arrow {
    transform: translateX(2px);
  }
  .motion-menu-open {
    animation: motion-menu-in var(--motion-fast) var(--ease-out) both;
  }
}
@keyframes motion-menu-in {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

`text-decoration-color` dipilih untuk underline karena aman untuk link yang wrap; efek
“tumbuh dari kiri” hanya dipakai di nav yang pendek.

## 6. Tahapan pekerjaan

| Tahap | Isi | Acceptance |
| --- | --- | --- |
| **M1 — Fondasi** | `motion.css`, refactor reduced-motion di `globals.css`, token sudah ada | `prefers-reduced-motion: reduce` → tidak ada transform; warna/opasitas masih transisi; tidak ada `transition: all` di codebase |
| **M2 — Micro-interactions** | Efek #1–#7 (link, arrow, tombol, filter, field, kartu) | Hover == focus-visible secara visual; `aria-pressed`/`aria-invalid` tidak berubah; axe 0 serious di light/dark |
| **M3 — Permukaan & menu** | Efek #8–#10 (tema, menu masuk, pending form) | Tema tidak berubah saat reload (script tetap sebelum paint); menu tetap punya tombol Close; klik link tetap navigasi |
| **M4 — Opsional** | Eksperimen `<ViewTransition>` crossfade ≤200ms, scope `<main>` saja | Butuh sign-off terpisah; mati total saat reduced motion; tidak menambah library; diuji Safari & Chrome |

Urutan M4 sengaja terakhir dan **tidak masuk definition of done** tanpa persetujuan.

## 7. Testing & QA

- Unit test komponen tetap memakai props eksplisit (tidak ada perubahan kontrak data).
- Status implementasi: `src/styles/motion.css` sudah ada; 3 test e2e motion ditambahkan
  (`tests/e2e/motion.spec.ts`) sehingga total **50 e2e**.
- E2E tambahan (Playwright):
  - `page.emulateMedia({ reducedMotion: "reduce" })` → `getComputedStyle(el).transform` tetap `none`
    saat hover, tetapi `color`/`background-color` berubah.
  - Hover dan `.focus()` pada link menghasilkan state visual yang sama.
  - Menu mobile: buka → Close → navigasi (test yang sudah ada diperluas ke animasi entry).
- Ulangi axe light/dark desktop & mobile (28 skenario) setelah M2 dan M3.
- Cek manual di 390 & 1440 pada kecepatan 1× (bukan slow-motion DevTools).
- Lighthouse: pastikan budget JS/CSS tidak berubah (CSS-only, 0 dependency baru).

## 8. Risiko & mitigasi

| Risiko | Mitigasi |
| --- | --- |
| Underline pseudo-element putus di link wrap | Pakai `text-decoration-color` untuk teks panjang; `::after` hanya di nav |
| Transisi tema terasa lambat | 200ms maksimal; hanya `background-color`/`color` |
| Animasi menu mengganggu fokus | Hanya animasi saat buka; `hidden` tetap mengatur DOM saat tutup |
| `<ViewTransition>` default 250ms melanggar budget | Jika M4 disetujui, override `::view-transition-*` ke ≤200ms atau lebih pendek |
| Duplikat `view-transition-name` membuat transisi diskip | Nama unik per halaman; tidak dipakai di elemen berulang seperti kartu |

## 9. Referensi

- [WCAG 2.2 SC 2.3.3 — Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions)
- [WCAG C39 — prefers-reduced-motion](https://www.w3.org/WAI/WCAG22/Techniques/css/C39)
- [Chrome for Developers — Motion guidance](https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/motion)
- [Designify — Micro-interactions that make a website feel premium](https://designify.design/blog/micro-interactions-web-design)
- [Fei Hu — Interfaces that feel better](https://fei.io/lab/interfaces-that-feel-better)
- [Next.js — Designing view transitions](https://nextjs.org/docs/app/guides/view-transitions)
