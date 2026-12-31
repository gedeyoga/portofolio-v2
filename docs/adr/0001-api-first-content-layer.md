# ADR-0001 — API-first content layer with a mock source

- **Status:** Accepted
- **Date:** 2026-11-15
- **Deciders:** Gede Yoga, engineering
- **Related:** [`05-data-contracts.md`](../05-data-contracts.md), [`02-architecture.md`](../02-architecture.md)

## Context

Konten (profile, projects, experiences, articles) akan datang dari API, tetapi API belum tersedia.
UI harus dibangun sekarang tanpa membuat asumsi yang nanti mahal untuk dilepas. Risiko utama:
komponen menyebar `fetch` sendiri, bentuk data berbeda-beda, dan migrasi ke API menjadi rewrite.

## Decision

Semua akses konten melewati satu **content layer**:

```
app / features → lib/content (accessor) → ContentSource → MockSource | HttpSource → Zod schema
```

- `src/lib/content/schema.ts` adalah satu-satunya definisi bentuk data (Zod → tipe TS).
- `ContentSource` adalah interface; implementasi `MockSource` (fixtures) dan `HttpSource` (fetch).
- Implementasi dipilih lewat `CONTENT_SOURCE=mock|http`.
- Komponen **tidak pernah** memanggil `fetch` atau mengimpor fixtures.
- Validasi runtime dilakukan di batas: fixtures di unit test, respons API di `HttpSource`.
- Filter `draft` dan sorting hanya di accessor `lib/content/index.ts`.
- Mapping DTO → domain hanya di `HttpSource`. Jika API memakai bentuk berbeda, UI tidak berubah.

## Consequences

**Positif**

- Migrasi ke API = mengisi `HttpSource` + env, tanpa menyentuh komponen.
- Tipe dan validasi konsisten antara data dummy dan produksi.
- Mudah diuji: fixture dan API memakai kontrak yang sama.
- Tidak ada data fetching tersembunyi di pohon komponen.

**Negatif / biaya**

- Sedikit boilerplate (interface + dua implementasi + accessor).
- Setiap field baru harus diperbarui di skema, fixtures, dan (nanti) API.
- `server-only` membatasi penggunaan accessor di client; ini disengaja.

## Alternatives considered

1. **Fetch langsung di Server Components.** Ditolak: duplikasi, sulit di-mock, tipe tidak terpusat.
2. **CMS client (Contentful/Sanity) langsung di komponen.** Ditolak: vendor lock-in dan bundle/client
   boundary berantakan; API sendiri lebih sederhana.
3. **JSON lokal diimpor langsung.** Ditolak: tidak memaksa kontrak dan sulit diganti API.

## Follow-up

- Tambahkan contract test yang membandingkan fixture dengan respons staging.
- Saat API live, pertahankan `MockSource` untuk CI dan fallback darurat.
- Tinjau ulang jika jumlah konten > 100 item (pertimbangkan pagination di accessor).
