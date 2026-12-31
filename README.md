# Portofolio v2 — Gede Yoga

Website portofolio Gede Yoga Permana Putra. Next.js App Router, konten lewat content layer
(mock sekarang, HTTP API nanti).

**Status:** Fase 1–9 selesai diimplementasikan. Semua halaman (landing, project, experience,
about, blog, article, contact) berjalan di atas content layer; SEO, OG, sitemap/RSS, HTTP source,
dan webhook revalidate sudah ada. Form contact **masih stub** (ADR-0004).

Berikutnya: keputusan publikasi (domain, social URLs, CV PDF, analytics, VPS, form delivery) dan
QA manual pra-launch (Lighthouse, Rich Results, screen reader, cross-browser).

## Menjalankan

```bash
pnpm install
cp .env.example .env.local   # PowerShell: Copy-Item .env.example .env.local
pnpm dev
```

Buka http://localhost:3000.

Untuk mencoba dari HP di jaringan yang sama, buka `http://192.168.1.2:3000` (IP LAN komputer).
Next 16 memblokir asset dev dari origin lain secara default; `allowedDevOrigins` di
`next.config.ts` sudah mengizinkan IP tersebut (dan wildcard `**` untuk dev). Jika IP LAN berubah,
update daftar itu lalu restart `pnpm dev`.

## Scripts

| Perintah                      | Fungsi                                  |
| ----------------------------- | --------------------------------------- |
| `pnpm dev`                    | dev server                              |
| `pnpm build` / `pnpm start`   | build produksi / jalankan               |
| `pnpm lint`                   | ESLint (termasuk boundary antar folder) |
| `pnpm typecheck`              | `tsc --noEmit`                          |
| `pnpm test` / `pnpm test:run` | Vitest (35 unit test)                   |
| `pnpm test:e2e`               | Playwright (50 test + axe + motion)     |
| `pnpm test:a11y`              | Hanya scan axe                          |
| `pnpm format`                 | Prettier                                |

Jalankan `pnpm exec playwright install chromium webkit` sekali sebelum `pnpm test:e2e`.

## Env

Lihat `.env.example`. Hanya `src/config/env.ts` yang membaca `process.env`, dan divalidasi Zod.
Rahasia (`CONTENT_API_TOKEN`, `REVALIDATE_SECRET`) tidak boleh berawalan `NEXT_PUBLIC_`.

## Struktur

```
src/app            routing, metadata, layout shell
src/components     ui primitives, layout, sections
src/features       komposisi domain + query + Server Action contact
src/lib/content    satu-satunya akses data (schema, mock/http source, accessor)
src/lib/seo        metadata, JSON-LD helper, OG
src/lib/utils      cn, formatter, filter artikel
src/content        fixtures dummy (3 project, 3 experience, 3 artikel + 1 draft, profil, site)
src/config         site, routes, nav, copy, env
src/styles         tokens.css, typography.css
public             images (webp), fonts (self-host), ikon, OG
docs               sumber kebenaran produk/arsitektur/desain/data/SEO
```

Aturan dependensi: `app → features → components → lib → config`. Tidak ada `fetch` di komponen.
Detail: `AGENTS.md`, `docs/02-architecture.md`, `docs/07-implementation-plan.md`.

## Catatan implementasi

- Scaffold dibuat manual (bukan `create-next-app` di folder ini) agar versi pin
  Next 16.4.6 / React 19.3.1 / Tailwind 4.3.5 tidak tertimpa dan `docs/` tetap utuh.
- Husky/commitlint/lint-staged ditunda sampai repository git diinisialisasi.
- Tema dikontrol `data-color` di `<html>` lewat inline script sebelum paint; tanpa cookie.
- Font: TeX Gyre Pagella / Inter / Inconsolata, self-host di `public/fonts/` (ADR-0002).
- `fg/subtle` light `#6D6D69` (bukan `#6F6F6B`) agar lulus axe AA 4.5:1.
- Output standalone hanya aktif di image Docker (`BUILD_STANDALONE=1`); lokal/e2e `next start`.
- Deploy: `Dockerfile`, `docker-compose.yml`, `Caddyfile`, `.github/workflows/deploy.yml`
  (skeleton — butuh domain, secrets VPS, dan API sebelum dipakai).
