# 01 — Product Brief

## Konteks

Portofolio ini adalah situs personal **Gede Yoga Permana Putra**, fullstack developer di Bali.
Desain yang sudah final menampilkan editorial, tipografi serif besar, garis tipis, banyak ruang kosong,
dan dua mode warna. Tujuannya bukan sekadar "portfolio template", tetapi bukti cara bekerja:
tenang, terstruktur, dan memperhatikan detail.

Situs harus terasa seperti dokumen yang dirancang, bukan dashboard.

## Masalah yang diselesaikan

1. Rekruter / calon klien perlu memahami **siapa, apa, dan bagaimana** Gede bekerja dalam < 60 detik.
2. Studi kasus perlu cukup dalam untuk menunjukkan penalaran teknis, tanpa menjadi novel.
3. Tulisan (journal) perlu punya rumah yang layak, bukan sekadar link eksternal.
4. Pengalaman kerja perlu punya halaman detail yang bisa dirujuk saat proses hiring.
5. Semua konten akan datang dari API, jadi UI tidak boleh bergantung pada hardcoded copy.

## Target audiens

| Audiens | Kebutuhan | Aksi yang diharapkan |
| --- | --- | --- |
| Hiring manager / tech lead | Bukti kedalaman teknis, peran, dampak | Buka project detail, hubungi |
| Calon klien | Kejelasan layanan, cara kerja, hasil | Buka project, kirim email |
| Sesama engineer | Insight, opini, catatan implementasi | Baca article, RSS, share |
| Recruiter | Ringkasan cepat, lokasi, status | Unduh CV, hubungi |

## Tujuan (outcome)

- **Kredibilitas**: pengunjung memahami positioning "fullstack developer, Bali, produk yang harus bekerja di hari Selasa biasa".
- **Kedalaman**: setiap project punya konteks masalah → keputusan → hasil.
- **Konsistensi**: semua halaman terasa dari sistem yang sama, light/dark setara.
- **Kecepatan**: halaman terbaca < 1.5 detik pada koneksi 4G; LCP < 2.0 detik.
- **Ditemukan**: metadata, structured data, sitemap, dan OG image lengkap untuk setiap halaman.
- **Maintainable**: menambah project/article = menambah data, bukan mengubah layout.

## Non-goals (fase ini)

- CMS/admin UI. Konten tetap dari API; sekarang mock.
- Multi-bahasa (i18n). Bahasa konten: Inggris.
- Login, komentar, newsletter backend.
- Pencarian server-side berskala besar. Filter blog cukup client-side untuk 3–30 artikel.
- Animasi berat / WebGL / page transition library.
- E-commerce, pembayaran, dashboard analytics publik.

## Prinsip produk

1. **Content first** — desain melayani teks, bukan sebaliknya. Tidak ada card yang "cantik" tapi kosong.
2. **Satu sumber kebenaran** — token, tipe konten, label, dan route masing-masing punya satu pemilik.
3. **Editorial, bukan dekoratif** — garis, label mono, dan nomor section adalah sistem, bukan aksen acak.
4. **Server by default** — JavaScript hanya untuk hal yang benar-benar interaktif.
5. **Aksesibel sejak awal** — keyboard, kontras, reduced motion, dan struktur heading tidak ditambal belakangan.
6. **Jujur pada data** — loading, empty, error, dan image fallback adalah bagian desain.
7. **Cepat itu fitur** — tidak ada library untuk hal yang bisa diselesaikan CSS/HTML.

## Metrik keberhasilan

| Metrik | Target |
| --- | --- |
| Lighthouse Performance (mobile) | ≥ 95 |
| Lighthouse Accessibility / Best Practices / SEO | 100 |
| LCP (mobile, 4G) | < 2.0 s |
| CLS | < 0.05 |
| INP | < 200 ms |
| Semua route punya title, description, canonical, OG | 100% |
| Rich Results (Article, Breadcrumb, Person) valid | 100% |
| axe violations (critical/serious) | 0 |
| Build & typecheck di CI | selalu hijau |

Metrik bisnis (opsional, setelah launch): jumlah klik `Get in touch`, jumlah buka project detail
per sesi, rasio scroll landing, dan subscriber RSS. Tidak perlu analytics berat; cukup
privacy-friendly analytics (mis. Plausible self-host) tanpa cookie pihak ketiga.

## Scope fase 1 (MVP)

- 7 route publik: 6 sesuai desain + `/contact` (form, ADR-0004).
- Light + dark, mengikuti preferensi sistem, bisa di-toggle, tersimpan.
- Landing dengan 6 section + anchor.
- Project detail, experience detail, about, blog index, article.
- Contact form (Name, Subject, Email, Message) — **UI + validasi saja, belum mengirim**.
- Mock data untuk 3 project, 3 experience, 3 artikel, 1 profile.
- SEO lengkap, sitemap, robots, RSS, dynamic OG.
- Responsive dari 320px sampai 1920px, dengan acuan 390 dan 1440.
- 404, error boundary, loading state.
- Unit test untuk util & komponen kunci, e2e untuk alur utama, axe smoke test.

## Scope fase 2 (setelah API siap)

- Ganti mock source dengan HTTP source tanpa mengubah komponen.
- ISR + on-demand revalidation dari webhook API.
- Halaman index `/work` dan `/experience` (opsional, lihat ADR-0003).
- Pengiriman form contact (Resend / route handler) + rate limit (ADR-0004).
- Draft preview mode.
- Pagination / infinite list untuk blog bila artikel > 30.

## Batasan teknis

- API belum ada. Kontrak data harus disepakati lebih dulu (lihat `05-data-contracts.md`).
- Desain memakai **Palatino Linotype**, **Inter**, dan **Consolas**. Dua di antaranya proprietary,
  jadi untuk publik diganti **TeX Gyre Pagella** (klon Palatino), **Inconsolata** (mono), dan
  **Inter** tetap — semuanya berlisensi terbuka dan di-self-host (ADR-0002). Line break perlu
  diverifikasi ulang terhadap screenshot desain.
- Hosting: **VPS sendiri** (Docker + Caddy), bukan Vercel (ADR-0005). Tidak ada CDN, tidak ada
  preview per PR.
- Desain hanya punya 2 breakpoint acuan (390 dan 1440); breakpoint tengah diturunkan dari grid,
  bukan improvisasi per komponen.
- Contact memakai route `/contact` dengan form (Name, Subject, Email, Message). Pada fase slicing,
  form belum mengirim apa pun (ADR-0004); jangan sampai terlihat seolah email terkirim.
- Tidak ada state "no results" di desain blog; tetap harus dibuat agar tidak bohong saat filter kosong.
- Halaman `/contact` tidak punya desain; ikuti token & pola komponen yang ada, jangan menambah
  gaya baru (sudut, shadow, warna).

## Definisi "selesai" untuk MVP

1. Semua route di atas dapat diakses, responsif, dan sesuai design reference (kecuali `/contact`,
   yang mengikuti design system).
2. Tidak ada warna, spacing, atau ukuran font hardcoded di komponen (kecuali lewat token).
3. Konten 100% berasal dari content layer; tidak ada array data di dalam file komponen.
4. Semua halaman lulus checklist SEO dan memiliki OG image.
5. axe: 0 critical/serious; navigasi keyboard penuh; focus terlihat.
6. `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` hijau.
7. README deployment dan env terdokumentasi.
