# ADR-0005 — Deploy on a self-managed VPS

- **Status:** Accepted — dikerjakan pada fase 9 (bukan sekarang, tapi dirancang sejak awal)
- **Date:** 2026-11-15
- **Deciders:** Gede Yoga
- **Related:** [`08-quality-and-workflow.md`](../08-quality-and-workflow.md), `02-architecture.md`

## Context

Situs akan dipublikasikan. Pilihan hosting awal adalah Vercel (nol konfigurasi untuk ISR,
image optimization, dan preview per PR), tetapi pemilik produk memilih **VPS sendiri** karena
sudah punya server dan ingin kontrol penuh atas data serta biaya yang tetap.

Konsekuensi penting: di VPS tidak ada CDN, tidak ada platform cache, dan tidak ada preview
deployment otomatis. Semua itu harus dirancang, bukan diandalkan.

## Decision

1. Runtime: **Next.js standalone** (`output: "standalone"`) di **Docker**, satu container `web`.
2. Reverse proxy + TLS otomatis: **Caddy 2** (bukan nginx + certbot — Caddy mengurus sertifikat
   dan HTTP→HTTPS tanpa konfigurasi tambahan).
3. Orkestrasi: **docker compose** di `/srv/portofolio` (compose file + `Caddyfile` + `.env.production`).
4. CI/CD: GitHub Actions membangun image, push ke **GHCR** (`latest` + tag SHA), lalu SSH ke VPS
   untuk `docker compose pull && up -d web`.
5. Cache ISR disimpan di volume Docker `next-cache` → bertahan saat container recreate.
6. **Hanya satu replica** `web` selama cache ISR masih per-disk. Scale-out butuh shared cache
   handler kustom — tidak dikerjakan sekarang.
7. Staging: container kedua di port berbeda atau lokal; wajib `noindex`.
8. Gambar tetap lewat Next image optimizer milik proses sendiri; tidak ada CDN eksternal.
   Bila traffic tinggi, tambahkan Cloudflare di depan (bukan sekarang).

## Konsekuensi

**Positif**

- Biaya tetap, kontrol penuh, tidak ada lock-in platform.
- Ringan: 1 container app + 1 container proxy, tanpa DB.
- TLS otomatis, satu file konfigurasi.

**Negatif**

- Tidak ada preview deployment per PR. Mitigasi: `pnpm build && pnpm start` lokal + Playwright.
- Cache ISR per-instance → tidak bisa horizontal scale tanpa handler Redis.
- Image optimization memakai CPU VPS; gambar besar bisa memblok render. Mitigasi: batas ukuran
  upload di API + `sizes` yang tepat + `unoptimized` hanya untuk aset statis kecil.
- Operasional (patch OS, disk, backup) menjadi tanggung jawab pemilik.
- Rollback manual (tag SHA), tidak ada "promote deployment".
- Build di CI, bukan di VPS (RAM VPS kecil tidak cukup untuk `next build`).

## Detail yang harus diingat saat implementasi

- `next.config.ts`: `output: "standalone"`, `images.remotePatterns` dibatasi host API.
- `HOSTNAME=0.0.0.0` dan `PORT=3000` di container (standalone `server.js` membaca env ini).
- Healthcheck memakai `wget` (tersedia di alpine) ke `/`.
- Firewall VPS: buka `22`, `80`, `443` saja. Container hanya `expose`, tidak `ports`.
- `.env.production` **tidak** masuk repo; disalin manual/aman.
- `docker image prune -f` di rollout, jangan `-a` (menghapus image rollback).
- Cache ISR boleh dihapus (`docker compose down -v next-cache` tidak ada; cukup hapus isi volume)
  — halaman akan di-generate ulang, tidak ada data hilang karena konten dari API.

## Alternatif yang ditolak

1. **Vercel.** Ditolak oleh pemilik produk (pilihan hosting).
2. **Static export.** Ditolak: kehilangan ISR, OG dinamis, dan revalidate webhook.
3. **nginx + certbot.** Ditolak: lebih banyak konfigurasi untuk hasil yang sama.
4. **Kubernetes / Nomad.** Ditolak: overkill untuk satu aplikasi satu container.
5. **PM2 + `next start` tanpa Docker.** Ditolak: environment tidak reproducible, upgrade Node
   berisiko, rollback sulit.

## Follow-up

- [ ] Saat memasuki fase 9, tulis `Dockerfile`, `docker-compose.yml`, `Caddyfile`, `.github/workflows/deploy.yml`.
- [ ] Uji reboot: `reboot` → `curl -I https://domain` hijau tanpa intervensi.
- [ ] Uji rollback ke tag SHA sebelumnya.
- [ ] Putuskan apakah Cloudflare di depan VPS diperlukan (lihat analytics traffic).