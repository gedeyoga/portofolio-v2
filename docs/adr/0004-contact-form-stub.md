# ADR-0004 — Contact page with a UI-only form (stub)

- **Status:** Accepted — submission belum aktif
- **Date:** 2026-11-15
- **Deciders:** Gede Yoga, engineering
- **Related:** ADR-0003, `04-information-architecture.md`

## Context

Desain asli tidak memiliki halaman contact; CTA `Get in touch` mengarah ke `mailto:` di footer CTA.
Pemilik produk ingin **form contact** dan **route `/contact`** terpisah.

Tahap sekarang adalah *slicing desain*: form dibangun dengan markup, styling, validasi, dan state
yang benar, tetapi **tidak mengirim apa pun**. Tidak ada backend, API key, atau layanan pihak ketiga
yang dipasang pada fase ini.

## Decision

1. Route baru `/contact`, mengikuti design system yang ada (tanpa desain FigCraft).
2. Field: **Name, Subject, Email, Message**.
3. Form memakai **Server Action** dengan `useActionState`, validasi Zod di server.
4. Dalam mode stub, action berhenti setelah validasi dan mengembalikan `{ status: "stub" }`.
   UI menampilkan state sukses palsu yang jelas: `Thanks — form is not connected yet.`
5. Tombol memakai `pending` state; field error tampil inline dengan `aria-describedby`.
6. Nav `GET IN TOUCH` → `/contact`; CTA landing tetap menampilkan email + link ke `/contact`.
7. Form tidak `noindex`; halaman tetap di sitemap (SEO ringan, bukan halaman tipis).

## Yang belum dipasang (dan kapan)

| Hal | Kapan |
| --- | --- |
| Pengiriman email (Resend/Route Handler) | saat ada domain + API key |
| Rate limit / spam protection | bersamaan dengan pengiriman nyata |
| Email konfirmasi ke pengirim | opsional, fase 2 |
| Analytics event submit | setelah analytics dipilih |

Migrasi nanti **hanya** mengubah isi server action (tambah `fetch` ke provider + rate limit);
field, markup, validasi, dan state UI tidak berubah.

## Alternatif yang ditolak

1. **Form langsung ke Resend sekarang.** Ditolak: butuh API key + domain terverifikasi; menambah
   scope sebelum ada konten nyata.
2. **Mailto fallback.** Ditolak: perilaku berbeda di tiap OS/browser dan tidak bisa divalidasi.
3. **Form di dalam landing `#contact`.** Ditolak oleh pemilik produk; route terpisah lebih jelas.

## Konsekuensi

**Positif** — form bisa direview dan diuji sekarang; kontrak validasi sudah ada; migrasi murah.

**Negatif** — pengunjung bisa mengira pesan terkirim. Karena itu copy stub harus eksplisit dan
sementara; hapus sebelum launch publik atau sambungkan ke provider.