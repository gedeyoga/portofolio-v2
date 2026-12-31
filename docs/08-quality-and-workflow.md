# 08 — Quality & Workflow

## Scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint . --max-warnings=0",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write .",
    "format:check": "prettier --check .",
    "test": "vitest",
    "test:run": "vitest run",
    "test:e2e": "playwright test",
    "test:a11y": "playwright test tests/e2e/a11y.spec.ts",
    "analyze": "ANALYZE=true next build"
  }
}
```

## TypeScript

`tsconfig.json` (tambahan penting):

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noFallthroughCasesInSwitch": true,
    "exactOptionalPropertyTypes": false,
    "verbatimModuleSyntax": true,
    "paths": { "@/*": ["./src/*"] }
  }
}
```

- `exactOptionalPropertyTypes` dimatikan karena menyulitkan props opsional React; kompensasi dengan Zod.
- Tidak ada `any`. Jika terpaksa, `// eslint-disable-next-line` + alasan di komentar.

## ESLint

- `eslint-config-next/core-web-vitals` + `typescript`.
- `eslint-plugin-boundaries` untuk aturan folder.
- `eslint-plugin-jsx-a11y` (sudah termasuk di Next).
- `import/order` via `@stylistic` atau `simple-import-sort` — pilih satu, jangan dua.

Contoh boundary:

```js
// eslint.config.mjs (ringkas)
{
  plugins: { boundaries },
  settings: {
    "boundaries/elements": [
      { type: "app", pattern: "src/app/**" },
      { type: "features", pattern: "src/features/*/**", capture: ["domain"] },
      { type: "components", pattern: "src/components/**" },
      { type: "lib", pattern: "src/lib/**" },
      { type: "config", pattern: "src/config/**" },
      { type: "content", pattern: "src/content/**" }
    ]
  },
  rules: {
    "boundaries/element-types": ["error", {
      default: "disallow",
      rules: [
        { from: "app", allow: ["features", "components", "lib", "config"] },
        { from: "features", allow: ["components", "lib", "config"] },
        { from: "components", allow: ["lib", "config"] },
        { from: "lib", allow: ["config", "content"] },
        { from: "content", allow: ["lib"] },
        { from: "config", allow: [] }
      ]
    }],
    "boundaries/no-unknown": "error"
  }
}
```

Aturan tambahan:

- `lib → content → lib` terlihat seperti siklus, tetapi alur nyata per modul hanya satu arah:
  `lib/content/schema.ts` tidak mengimpor apa pun, `src/content/*` hanya mengimpor schema, dan
  `lib/content/mock-source.ts` yang mengimpor fixtures. Jangan menambah import `content` dari
  modul `lib` lain (mis. `lib/seo`).
- `no-restricted-imports` untuk `server-only` di file client (dan sebaliknya).
- Larang `dangerouslySetInnerHTML` kecuali di `lib/seo/json-ld.ts`.
- Larang `console.log` (kecuali `console.error` di error boundary).
- Larang `moment`, `lodash` (kecuali import per-fungsi), `axios`.

## Prettier

```json
{
  "semi": true,
  "singleQuote": false,
  "tabWidth": 2,
  "trailingComma": "all",
  "printWidth": 100,
  "plugins": ["prettier-plugin-tailwindcss"]
}
```

`prettier-plugin-tailwindcss` harus tahu entry CSS: `tailwindStylesheet: "./src/app/globals.css"`.

## Testing

### Unit (Vitest + Testing Library)

| Area | Contoh test |
| --- | --- |
| Schema | fixtures valid, slug invalid ditolak, description > 160 ditolak |
| Accessor | draft difilter, sorting benar, `getAdjacent` wrap |
| Util | `formatDate`, `readingTime`, `absoluteUrl`, `slugifyHeading` |
| Komponen | `ProjectRow` merender link & tahun; `MetaList` label/value; `Tag` aria-pressed |
| SEO | `buildArticleJsonLd` menghasilkan `dateModified`; sanitasi `<` |
| Filter | `filterArticles(query, category)` case-insensitive, empty result |

Konvensi:

- Satu file test per modul: `src/lib/utils/format-date.test.ts` atau `tests/unit/...` (pilih satu).
  Rekomendasi: co-locate di `src/**/*.test.ts` agar mudah ditemukan; e2e di `tests/e2e`.
- Jangan snapshot seluruh halaman; snapshot hanya untuk JSON-LD / output kecil.
- Jangan mock content layer di test komponen; beri props eksplisit.

### E2E (Playwright)

Skenario minimum:

1. Landing: hero tampil, nav anchor menggulir ke `#work`.
2. Klik project pertama → detail benar → next project → halaman valid.
3. `/about` memuat heading & education.
4. Blog: filter `ENGINEERING` menampilkan 3; search `zzz` menampilkan empty state; clear.
5. Article: body, author, next article.
6. 404: `/work/tidak-ada` → status 404 + link kembali.
7. Tema: toggle mengubah `data-color`, reload mempertahankan pilihan.
8. Mobile viewport 390: hamburger membuka menu, Esc menutup, fokus kembali.
9. Contact: submit kosong → 4 error inline; submit valid → status stub terlihat.
10. axe scan setiap route (light & dark).

```ts
// playwright.config.ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: { baseURL: "http://127.0.0.1:3000", trace: "on-first-retry" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["iPhone 13"] } },
  ],
  webServer: {
    command: "pnpm build && pnpm start",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: !process.env.CI,
    env: { CONTENT_SOURCE: "mock", NEXT_PUBLIC_SITE_URL: "http://127.0.0.1:3000" },
  },
});
```

### Accessibility

- `@axe-core/playwright` di setiap route; gagalkan test jika ada `critical` atau `serious`.
- Manual: keyboard-only, 200% zoom, `prefers-reduced-motion`, Windows High Contrast.
- Jangan hanya mengandalkan axe; ia tidak menangkap semua masalah fokus/urutan.

### Performance

- Lighthouse CI dengan budget:

```json
{
  "ci": {
    "collect": { "numberOfRuns": 3, "settings": { "preset": "desktop" } },
    "assert": {
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.95 }],
        "categories:accessibility": ["error", { "minScore": 1 }],
        "categories:best-practices": ["error", { "minScore": 1 }],
        "categories:seo": ["error", { "minScore": 1 }],
        "largest-contentful-paint": ["error", { "maxNumericValue": 2000 }],
        "cumulative-layout-shift": ["error", { "maxNumericValue": 0.05 }]
      }
    }
  }
}
```

- Ukur juga mobile (throttled) secara manual sebelum launch.

## Git & commit

- Trunk-based: branch pendek dari `main`, PR kecil (< 400 baris perubahan bila mungkin).
- Nama branch: `feat/landing-hero`, `fix/mobile-menu-focus`, `chore/tokens`, `docs/architecture`.
- Conventional Commits:

```
feat(landing): add hero section from design
fix(nav): keep focus inside mobile menu
refactor(content): extract gallery schema
docs(seo): document structured data plan
chore(deps): bump next to 16.4.6
```

- Satu commit = satu maksud. Jangan campur formatting besar dengan perubahan logika.
- `commitlint` + `husky` pada `commit-msg`; `lint-staged` pada `pre-commit` (`eslint --fix`, `prettier`).
- Jangan commit `.env.local`, screenshot besar, atau file FigCraft.

## CI

`.github/workflows/ci.yml`:

```yaml
name: ci
on:
  pull_request:
  push:
    branches: [main]

jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with: { version: 11 }
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm typecheck
      - run: pnpm lint
      - run: pnpm test:run
      - run: pnpm build
        env:
          CONTENT_SOURCE: mock
          NEXT_PUBLIC_SITE_URL: https://example.com
          REVALIDATE_SECRET: ci-only

  e2e:
    needs: quality
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with: { version: 11 }
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: pnpm }
      - run: pnpm install --frozen-lockfile
      - run: pnpm exec playwright install --with-deps chromium
      - run: pnpm test:e2e
        env:
          CONTENT_SOURCE: mock
          NEXT_PUBLIC_SITE_URL: http://127.0.0.1:3000
          REVALIDATE_SECRET: ci-only
      - uses: actions/upload-artifact@v4
        if: failure()
        with: { name: playwright-report, path: playwright-report }
```

Tambahan:

- Job `e2e` memakai `pnpm exec playwright install --with-deps chromium webkit`; project mobile
  memakai `iPhone 13` (WebKit), jadi Chromium saja tidak cukup.
- `output: "standalone"` hanya aktif bila `BUILD_STANDALONE=1` (di-set di Dockerfile). Lokal dan
  e2e memakai `next start` agar `public/` dan `.next/static` terlayani tanpa copy manual.
- Implementasi saat ini: 35 unit test + 50 e2e (axe light/dark desktop/mobile + motion) hijau.

- Dependabot / Renovate untuk update mingguan (group minor).
- `pnpm audit --prod` di CI (non-blocking untuk low severity).
- Build harus gagal jika ada type error atau lint warning.

## Deploy

Target: **VPS sendiri** (lihat [`adr/0005-deploy-vps.md`](./adr/0005-deploy-vps.md)).
Vercel tidak dipakai. Ringkas: Docker image Next.js standalone + Caddy sebagai reverse proxy/TLS,
di-deploy lewat `docker compose` dan GitHub Actions ke VPS.

| Environment | Lokasi | `CONTENT_SOURCE` | `NEXT_PUBLIC_SITE_URL` | Robots |
| --- | --- | --- | --- | --- |
| Local | laptop | `mock` | `http://localhost:3000` | index |
| Staging | VPS (port 3001) atau lokal | `http` (staging API) | staging URL | `noindex` |
| Production | VPS (port 3000) | `http` | domain final | index |

### Bentuk runtime

```dockerfile
# Dockerfile (multi-stage)
FROM node:22-alpine AS deps
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

FROM node:22-alpine AS build
WORKDIR /app
RUN corepack enable
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN pnpm build

FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
RUN addgroup -S nodejs && adduser -S nextjs -G nodejs
COPY --from=build /app/public ./public
COPY --from=build --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=build --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]
```

`next.config.ts` wajib: `output: "standalone"` saat build image, diaktifkan dengan
`BUILD_STANDALONE=1`. Lokal/e2e memakai `next start` tanpa env tersebut agar `public/` dan
`.next/static` ikut terlayani.

**Catatan ISR di VPS:** cache ISR disimpan di disk (`.next/cache`), bukan CDN. Konsekuensinya:

- Mount volume `next-cache:/app/.next/cache` agar cache bertahan saat container recreate.
- **Hanya boleh 1 container** aplikasi (cache per instance). Jangan `--scale 2` tanpa
  shared cache (Redis handler kustom) — halaman akan tidak konsisten.
- On-demand revalidate (`/api/revalidate`) tetap berfungsi karena menulis ke cache yang sama.

```yaml
# docker-compose.yml (VPS)
services:
  web:
    image: ghcr.io/<owner>/portofolio-v2:latest
    restart: unless-stopped
    env_file: .env.production
    expose: ["3000"]
    volumes:
      - next-cache:/app/.next/cache
    healthcheck:
      test: ["CMD", "wget", "-qO-", "http://127.0.0.1:3000/"]
      interval: 30s
      timeout: 5s
      retries: 3

  caddy:
    image: caddy:2-alpine
    restart: unless-stopped
    ports: ["80:80", "443:443"]
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile:ro
      - caddy-data:/data
      - caddy-config:/config
    depends_on: [web]

volumes:
  next-cache:
  caddy-data:
  caddy-config:
```

```
# Caddyfile
example.com {
  encode zstd gzip
  reverse_proxy web:3000
}
```

Caddy mengurus sertifikat TLS otomatis. Jangan menambah nginx + certbot kecuali Caddy tidak bisa
dipakai di VPS tersebut.

### Langkah deploy pertama (sekali)

- [ ] VPS: Docker + Docker Compose plugin, user non-root, firewall (`22`, `80`, `443` saja).
- [ ] `ssh` key-only, `PasswordAuthentication no`, `fail2ban`.
- [ ] DNS A/AAAA ke IP VPS; tunggu propagasi sebelum Caddy start.
- [ ] `.env.production` di VPS (bukan di repo): `CONTENT_SOURCE=http`, `NEXT_PUBLIC_SITE_URL`,
      `REVALIDATE_SECRET`, `API_BASE_URL`, token API.
- [ ] `docker compose up -d` → cek `curl -I https://domain`.
- [ ] Uji `/api/revalidate` dengan secret; verifikasi halaman berubah < 5 detik.

### Deploy berikutnya (CI)

```yaml
# .github/workflows/deploy.yml (ringkas)
name: deploy
on:
  push: { branches: [main] }
  workflow_dispatch:

jobs:
  build-push:
    runs-on: ubuntu-latest
    permissions: { contents: read, packages: write }
    steps:
      - uses: actions/checkout@v4
      - uses: docker/setup-buildx-action@v3
      - uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}
      - uses: docker/build-push-action@v6
        with:
          push: true
          tags: ghcr.io/${{ github.repository }}:latest
          cache-from: type=gha
          cache-to: type=gha,mode=max

  rollout:
    needs: build-push
    runs-on: ubuntu-latest
    steps:
      - uses: appleboy/ssh-action@v1
        with:
          host: ${{ secrets.VPS_HOST }}
          username: ${{ secrets.VPS_USER }}
          key: ${{ secrets.VPS_SSH_KEY }}
          script: |
            cd /srv/portofolio
            docker compose pull web
            docker compose up -d web
            docker image prune -f
```

Deploy hanya setelah job `quality` + `e2e` di `ci.yml` hijau (`workflow_run` atau gabung satu file).

### Rollback

- Image di-tag juga dengan commit SHA: `ghcr.io/<owner>/portofolio-v2:<sha>`.
- Rollback: `docker compose run` dengan tag sebelumnya, atau ubah `image:` ke SHA lalu
  `docker compose up -d web`.
- Jangan `docker system prune -a` di VPS — menghapus image rollback.

### Backup

- Konten berasal dari API (bukan DB lokal) → tidak ada DB untuk di-backup.
- Yang perlu: `.env.production`, `Caddyfile`, `docker-compose.yml`, volume `caddy-data`
  (sertifikat). Simpan salinan di password manager / repo privat.

Checklist sebelum publish:

- [ ] Env produksi diisi, secret tidak di bundle (`NEXT_PUBLIC_*` saja yang publik).
- [ ] Domain + HTTPS aktif; HTTP redirect ke HTTPS; `www` → apex (atau sebaliknya).
- [ ] `NEXT_PUBLIC_SITE_URL` tanpa trailing slash.
- [ ] Sitemap + robots dapat diakses.
- [ ] Webhook revalidate diuji dari staging.
- [ ] Staging `noindex`; production index.
- [ ] Error monitoring aktif (Sentry self-host atau UptimeRobot + log).
- [ ] `docker compose up -d` setelah reboot diuji (`restart: unless-stopped`).
- [ ] Rollback ke SHA sebelumnya diuji minimal sekali.

Jangan deploy sebagai static export (`output: "export"`) karena ISR, OG dinamis, dan webhook tidak jalan.

## Security & headers

`next.config.ts`:

```ts
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
];
```

- CSP: mulai dengan `Content-Security-Policy-Report-Only`, lalu enforce setelah daftar sumber stabil.
  Minimal: `default-src 'self'`; `img-src 'self' https://cdn... data:`; `script-src 'self' 'unsafe-inline'`
  (inline theme script + Next). Jika memakai Plausible, tambahkan domainnya.
- `remotePatterns` gambar dibatasi host API/CDN.
- `/api/revalidate` wajib secret + allowlist tag + rate limit sederhana (IP/token).
- Jangan menampilkan stack trace ke pengguna.
- JSON-LD disanitasi (`<` → `\u003c`).
- Dependency: minimal, review sebelum menambah.

## Monitoring

| Hal | Alat | Aksi |
| --- | --- | --- |
| Error runtime | Sentry (self-host / Kotak) atau `docker compose logs -f web` | Alert ke email |
| Web Vitals | `useReportWebVitals` → endpoint sendiri / Plausible | Review bulanan |
| Traffic | Plausible (opsional) | Tanpa cookie pihak ketiga |
| Uptime | Better Stack / UptimeRobot | Cek `/` tiap 5 menit |
| Search | Google Search Console | Cek coverage mingguan setelah launch |
| Build | GitHub Actions | Gagal build = perbaiki sebelum merge |
| Disk VPS | `df -h` cron / alert | Image lama menumpuk → `docker image prune` |

## Review checklist (PR)

- [ ] Perubahan sesuai issue/scope; tidak ada refactor tak terkait.
- [ ] Nama file/komponen konsisten; tidak ada duplikasi komponen.
- [ ] Data berasal dari content layer; tidak ada fixture di komponen.
- [ ] Tidak ada token hardcoded.
- [ ] Server/client boundary benar (`"use client"` hanya di daun).
- [ ] Light & dark, 390 & 1440.
- [ ] Keyboard, focus, aria.
- [ ] Metadata/OG untuk route baru.
- [ ] Test ditambah/diperbarui.
- [ ] Docs diperbarui jika kontrak berubah.

## Konvensi dokumentasi

- `docs/` untuk keputusan dan rencana; `AGENTS.md` untuk aturan operasional agent.
- ADR untuk keputusan yang sulit dibalik (font, data source, routing).
- Setiap dokumen punya tanggal/status di ADR; dokumen plan tidak perlu changelog.
- Tulis dalam bahasa yang ringkas; hindari jargon tanpa definisi.
