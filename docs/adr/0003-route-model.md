# ADR-0003 — Route model: anchor sections on the landing, detail pages as routes

- **Status:** Accepted
- **Date:** 2026-11-15
- **Deciders:** Gede Yoga, engineering
- **Related:** [`04-information-architecture.md`](../04-information-architecture.md), [`README.md`](../README.md)

## Context

Desain yang ada terdiri dari:

- Landing dengan section Work, About, Experience, Journal, Contact.
- Halaman detail project dan experience.
- Halaman About dan Blog yang berdiri sendiri.
- Halaman article.

Tidak ada desain untuk halaman index `/work` atau `/experience`. Nav menggunakan label
`WORK` dan `EXPERIENCE` yang secara visual mengarah ke section landing.

## Decision

Route publik:

```
/                     landing (section: #work, #about, #experience, #journal)
/work/[slug]          project detail
/experience/[slug]    experience detail
/about                about
/blog                 journal index
/blog/[slug]          article
/contact              contact + form (lihat ADR-0004)
```

- `WORK` → `/#work`, `EXPERIENCE` → `/#experience`.
- `ABOUT` → `/about`, `BLOG` → `/blog`, `GET IN TOUCH` → `/contact`.
- Detail page tetap punya URL sendiri agar bisa di-share, diindeks, dan di-SEO.
- Tidak membuat `/work` atau `/experience` **index** (halaman daftar) pada MVP.
- Anchor memakai `scroll-mt` agar judul tidak tertutup header.

## Consequences

**Positif**

- Sesuai desain; tidak mengarang halaman baru.
- URL detail tetap bersih dan dapat diindeks.
- Scope MVP lebih kecil dan cepat diluncurkan.

**Negatif**

- Project/experience hanya bisa ditemukan dari landing, next-item, dan sitemap.
- Breadcrumb `Home > Selected work > {project}` menunjuk ke anchor `/#work`, bukan index page.
- Jika koleksi bertambah (> 6 project), landing tidak lagi cukup sebagai daftar.

## Revisit trigger

Buat `/work` dan `/experience` index bila salah satu terjadi:

- Jumlah project/experience > 6.
- Ada kebutuhan filter/kategori.
- Analytics menunjukkan pengguna mencari daftar lengkap.
- Search Console menunjukkan detail page kesulitan ditemukan.

Jika dibuat, halaman index memakai komponen section yang sama (`WorkSection`,
`ExperienceSection`) + `PageHeader`, tanpa desain baru yang menyimpang.

## Alternatives considered

1. **Semua section + detail dalam satu halaman panjang.** Ditolak: detail terlalu dalam untuk
   landing, URL tidak shareable per project.
2. **Index page sekarang.** Ditolak: tidak ada desain, menambah scope, dan belum dibutuhkan.
3. **Slug di query (`/?project=balimmo`).** Ditolak: buruk untuk SEO dan canonical.
