# 05 — Data Contracts & Content Layer

Dokumen ini adalah **satu sumber kebenaran** untuk bentuk data. UI, fixtures, dan API masa depan
harus mengikuti skema di sini.

## Prinsip

1. **Zod adalah sumber tipe.** Tidak ada interface duplikat manual.
2. **Validasi di batas.** Fixtures divalidasi saat test; respons API divalidasi saat runtime.
3. **UI tidak tahu transport.** Komponen memanggil `getProjects()`, bukan `fetch('/v1/projects')`.
4. **DTO ≠ domain.** Jika API memakai bentuk lain, mapping hanya di `http-source.ts`.
5. **Field wajib minimal.** Jangan menambah field yang tidak dipakai UI.
6. **Tidak ada `any`.** `z.unknown()` + parse untuk payload eksternal.
7. **Tanggal ISO 8601 UTC** (`2026-02-12T00:00:00.000Z`), ditampilkan dengan formatter tunggal.
8. **Slug immutable.** Jika berubah, sediakan redirect 301.

## Skema (`src/lib/content/schema.ts`)

```ts
import { z } from "zod";

export const slugSchema = z
  .string()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "lowercase-kebab-case only");

export const isoDateSchema = z.string().datetime({ offset: true });

export const statusSchema = z.enum(["draft", "published"]);

export const imageSchema = z.object({
  src: z.string().min(1),          // path absolut atau URL CDN
  alt: z.string().min(1),          // wajib, tidak boleh kosong
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  blurDataURL: z.string().optional(),
  caption: z.string().optional(),
  credit: z.string().optional(),
  focalPoint: z
    .object({ x: z.number().min(0).max(1), y: z.number().min(0).max(1) })
    .optional(),
});

export const seoSchema = z.object({
  title: z.string().min(1).max(60),
  description: z.string().min(50).max(160),
  ogImage: imageSchema.optional(),
  noindex: z.boolean().default(false),
});

export const metaItemSchema = z.object({
  label: z.string().min(1),        // "CURRENTLY"
  value: z.string().min(1),        // "Balimmo"
});

export const actionLinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  external: z.boolean().default(false),
  icon: z.enum(["none", "arrow-right", "arrow-up-right", "arrow-down"]).default("none"),
});

export const stackItemSchema = z.object({
  label: z.string().min(1),        // "FRONTEND"
  value: z.string().min(1),        // "Next.js · TypeScript · Tailwind CSS"
  note: z.string().default(""),    // "Product surface and design system"
});

export const highlightSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
});

/* ---------------------------------- Work --------------------------------- */

export const projectSchema = z.object({
  slug: slugSchema,
  title: z.string().min(1),
  summary: z.string().min(1),       // dipakai di row landing
  dek: z.string().min(1),           // paragraf pembuka halaman detail
  category: z.string().min(1),      // "PROPERTY · HOSPITALITY" (header detail)
  rowCategory: z.string().min(1),   // "BOOKING" (row landing)
  projectType: z.enum(["full-time", "freelance", "personal", "collaboration"]),
  client: z.string().min(1),
  year: z.string().min(4).max(9),
  duration: z.string().min(1),
  scope: z.string().min(1),
  role: z.string().min(1),
  cover: imageSchema,
  coverFigure: z.string().min(1),   // "FIG. 01 — PRIVATE VILLAS, UBUD"
  coverNote: z.string().default(""),
  galleryMeta: z.string().default(""), // "FIG. 02 — 04 · SELECTED SCREENS"
  features: z.array(highlightSchema).min(1),
  stack: z.array(stackItemSchema).min(1),
  gallery: z
    .array(
      z.object({
        image: imageSchema,
        figure: z.string().min(1),
        note: z.string().default(""),
      }),
    )
    .default([]),
  links: z.array(actionLinkSchema).default([]),
  order: z.number().int().nonnegative(),
  status: statusSchema,
  publishedAt: isoDateSchema,
  updatedAt: isoDateSchema,
  seo: seoSchema,
});

/* ------------------------------- Experience ------------------------------ */

export const experienceSchema = z.object({
  slug: slugSchema,
  company: z.string().min(1),
  role: z.string().min(1),
  summary: z.string().min(1),
  employmentType: z.enum(["full-time", "part-time", "freelance", "contract", "education"]),
  location: z.string().min(1),
  team: z.string().default(""),
  period: z.object({
    start: z.string().min(4),       // "2023"
    end: z.string().nullable(),     // null = sekarang
    label: z.string().min(4),       // "2023 — Now"
  }),
  current: z.boolean(),
  roles: z
    .array(
      z.object({
        title: z.string().min(1),
        start: z.string().min(4),
        end: z.string().nullable(),
        description: z.string().min(1),
      }),
    )
    .default([]),
  responsibilities: z.array(highlightSchema).default([]),
  highlights: z.array(highlightSchema).default([]),
  stack: z.array(stackItemSchema).default([]),
  gallery: projectSchema.shape.gallery,
  meta: z.array(metaItemSchema).min(1),
  order: z.number().int().nonnegative(),
  status: statusSchema,
  publishedAt: isoDateSchema,
  updatedAt: isoDateSchema,
  seo: seoSchema,
});

/* --------------------------------- Journal ------------------------------- */

export const articleCategorySchema = z.enum(["engineering", "process", "tooling"]);

const blockBase = z.object({ id: z.string().min(1) });

export const articleBlockSchema = z.discriminatedUnion("type", [
  blockBase.extend({ type: z.literal("paragraph"), text: z.string().min(1) }),
  blockBase.extend({ type: z.literal("heading"), text: z.string().min(1) }),
  blockBase.extend({
    type: z.literal("quote"),
    text: z.string().min(1),
    cite: z.string().optional(),
  }),
  blockBase.extend({
    type: z.literal("list"),
    ordered: z.boolean().default(false),
    items: z.array(z.string().min(1)).min(1),
  }),
  blockBase.extend({
    type: z.literal("image"),
    image: imageSchema,
    figure: z.string().optional(),
    note: z.string().optional(),
  }),
  blockBase.extend({
    type: z.literal("callout"),
    title: z.string().optional(),
    text: z.string().min(1),
  }),
  blockBase.extend({ type: z.literal("divider") }),
]);

export const authorSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  bio: z.string().min(1),
  email: z.string().email(),
  avatar: imageSchema,
});

export const articleSchema = z.object({
  slug: slugSchema,
  title: z.string().min(1),
  dek: z.string().min(1),
  category: articleCategorySchema,
  categoryLabel: z.string().min(1),   // "ENGINEERING"
  tags: z.array(z.string().min(1)).min(1),
  publishedAt: isoDateSchema,
  updatedAt: isoDateSchema,
  format: z.string().min(1),          // "Essay"
  location: z.string().min(1),
  hero: imageSchema,
  heroFigure: z.string().min(1),
  heroNote: z.string().default(""),
  body: z.array(articleBlockSchema).min(1),
  author: authorSchema,
  readingMinutes: z.number().int().positive().optional(),
  relatedSlugs: z.array(slugSchema).default([]),
  status: statusSchema,
  seo: seoSchema,
});

/* --------------------------------- Profile ------------------------------- */

export const profileSchema = z.object({
  name: z.string().min(1),            // "Gede Yoga"
  fullName: z.string().min(1),
  wordmark: z.string().min(1),
  headline: z.string().min(1),
  kicker: z.string().min(1),          // "INTRODUCTION"
  tagline: z.string().min(1),         // "FULLSTACK DEVELOPER · BALI"
  intro: z.string().min(1),
  location: z.string().min(1),
  timezone: z.string().min(1),
  since: z.string().min(4),
  focus: z.string().min(1),
  currently: z.string().min(1),
  availability: z.string().min(1),
  email: z.string().email(),
  portrait: imageSchema,
  about: z.object({
    title: z.string().min(1),
    intro: z.string().min(1),
    focus: z.string().min(1),        // "Fullstack, product engineering" (About meta)
    paragraphs: z.array(z.string().min(1)).min(1),
    manifesto: z.string().min(1),
    teaser: z.object({
      title: z.string().min(1),      // \"I care about the last 10%.\"
      paragraphs: z.array(z.string().min(1)).min(1),
      toolkit: z.array(z.string().min(1)).min(1),
    }),
    principles: z.array(highlightSchema).min(1),
    elsewhere: z
      .array(
        z.object({
          label: z.string().min(1),  // \"Workshop — Make Your First UI Design\"
          items: z.array(z.string().min(1)).min(1),
        }),
      )
      .default([]),
    education: z
      .array(
        z.object({
          institution: z.string().min(1),
          program: z.string().min(1),
          period: z.string().min(4),
          note: z.string().default(""),
        }),
      )
      .default([]),
    photos: z.array(z.object({ image: imageSchema, figure: z.string() })).default([]),
  }),
  socials: z.array(actionLinkSchema).min(1),
  seo: seoSchema,
});

export const siteConfigSchema = z.object({
  name: z.string(),
  url: z.string().url(),
  locale: z.string().default("en"),
  description: z.string(),
  footer: z.object({
    copyright: z.string(),
    locale: z.string(),
    pageLabel: z.string(),
  }),
  defaultOgImage: imageSchema,
});

export type Image = z.infer<typeof imageSchema>;
export type Seo = z.infer<typeof seoSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Article = z.infer<typeof articleSchema>;
export type ArticleSummary = Omit<Article, "body">;
export type ArticleBlock = z.infer<typeof articleBlockSchema>;
export type Author = z.infer<typeof authorSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type SiteConfig = z.infer<typeof siteConfigSchema>;
export type ArticleCategory = z.infer<typeof articleCategorySchema>;
```

> `projectSchema.shape.gallery` dipakai ulang oleh `experienceSchema`. Jika nanti bentuknya berbeda,
> ekstrak `galleryItemSchema` — jangan menduplikasi.

## Content source (`src/lib/content/source.ts`)

```ts
import "server-only";
import { env } from "@/config/env";
import type { Article, Experience, Profile, Project, SiteConfig } from "./schema";

export interface ContentSource {
  getSite(): Promise<SiteConfig>;
  getProfile(): Promise<Profile>;
  getProjects(): Promise<Project[]>;
  getProjectBySlug(slug: string): Promise<Project | null>;
  getExperiences(): Promise<Experience[]>;
  getExperienceBySlug(slug: string): Promise<Experience | null>;
  /** List tidak pernah membawa `body` artikel. */
  getArticles(): Promise<ArticleSummary[]>;
  getArticleBySlug(slug: string): Promise<Article | null>;
}

export function createContentSource(): ContentSource {
  return env.CONTENT_SOURCE === "http"
    ? createHttpSource()
    : createMockSource();
}
```

Accessor publik (`src/lib/content/index.ts`) — **satu-satunya pintu masuk**:

```ts
import "server-only";
import { cache } from "react";
import { createContentSource } from "./source";

const source = createContentSource();

const published = <T extends { status: "draft" | "published" }>(items: T[]) =>
  items.filter((item) => item.status === "published");

export const getSite = cache(() => source.getSite());
export const getProfile = cache(() => source.getProfile());

export const getProjects = cache(async () =>
  published(await source.getProjects()).sort((a, b) => a.order - b.order),
);

export const getProject = cache(async (slug: string) => {
  const project = await source.getProjectBySlug(slug);
  return project?.status === "published" ? project : null;
});

export const getExperiences = cache(async () =>
  published(await source.getExperiences()).sort((a, b) => a.order - b.order),
);

export const getExperience = cache(async (slug: string) => {
  const experience = await source.getExperienceBySlug(slug);
  return experience?.status === "published" ? experience : null;
});

export const getArticles = cache(async () =>
  published(await source.getArticles()).sort(
    (a, b) => Date.parse(b.publishedAt) - Date.parse(a.publishedAt),
  ),
);

export const getArticle = cache(async (slug: string) => {
  const article = await source.getArticleBySlug(slug);
  return article?.status === "published" ? article : null;
});

export const getAdjacent = cache(async (kind: "project" | "article", slug: string) => {
  const items = kind === "project" ? await getProjects() : await getArticles();
  if (items.length < 2) return null;
  const index = items.findIndex((item) => item.slug === slug);
  return index === -1 ? null : items[(index + 1) % items.length];
});
```

Aturan:

- Filter `draft` **hanya** di accessor, sekali.
- Sorting juga di accessor. UI tidak sorting.
- `getAdjacent` adalah satu-satunya logika "next"; tidak ada duplikasi di komponen.
- `getAdjacent` mengembalikan `null` bila koleksi < 2 item — jangan pernah menunjuk ke diri sendiri.
- Accessor mengembalikan `null`, bukan melempar error, untuk slug tidak ditemukan.
- Accessor **tidak** mengembalikan `undefined` atau array kosong yang ambigu.

## Query & selector per fitur

Batas jumlah item untuk landing adalah **copy/konfigurasi**, bukan angka di JSX maupun di query.
Pemiliknya `config/copy.ts` (lihat juga `04-information-architecture.md`):

```ts
// src/config/copy.ts (potongan)
export const landingLimits = { projects: 3, articles: 3 } as const;
export const workMetaRange = "2024 — 2026";
```

`features/work/queries.ts`:

```ts
import { getProjects } from "@/lib/content";
import { landingLimits, workMetaRange } from "@/config/copy";

export async function getLandingProjects() {
  return (await getProjects()).slice(0, landingLimits.projects);
}

export async function getProjectCountLabel() {
  const count = (await getProjects()).length;
  const words = ["ZERO", "ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX"];
  return `${words[count] ?? count} PROJECTS / ${workMetaRange}`;
}
```

`features/journal/queries.ts`:

```ts
export async function getLandingArticles() {
  return (await getArticles()).slice(0, landingLimits.articles);
}

export async function getArticleSummaries() {
  return getArticles(); // accessor sudah menghilangkan body
}
```

`getArticleSummaries` penting: jangan mengirim `body` ke client untuk filter blog. Untuk arithmetic
"next", accessor `getAdjacent` mengembalikan union; pakai `getAdjacentProject` / `getAdjacentArticle`
yang sudah bertipe konkret (Tanpa `as`).

## Mock data (fase sekarang)

Lokasi: `src/content/*.ts`. Validasi di `tests/unit/fixtures.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { articleSchema, experienceSchema, profileSchema, projectSchema } from "@/lib/content/schema";
import { projects } from "@/content/projects";
// ...

it("fixtures match the contract", () => {
  expect(() => projects.forEach((p) => projectSchema.parse(p))).not.toThrow();
  // ...
});
```

### Projects (3)

| # | Slug | Title | Row label | Kategori detail | Type | Client | Year | Duration | Scope | Role |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | `balimmo` | Balimmo | BOOKING | PROPERTY · HOSPITALITY | full-time | Balimmo | 2025 | 12 weeks | Web app | Design + frontend |
| 02 | `konek-market` | Konek Market | MARKETPLACE | COMMERCE · MARKETPLACE | freelance | Konek | 2024 | 8 weeks | Storefront | Product + frontend |
| 03 | `nusa-collection` | Nusa Collection | BRAND SITE | HOSPITALITY · BRAND | freelance | Nusa Collection | 2024 | 6 weeks | Brand site | Design + build |

**Balimmo** (sesuai desain):
- summary: `Villa booking and operations platform for property teams across Bali.`
- dek: `A booking and operations platform for villa teams in Bali, rebuilt around availability, speed, and trust.`
- coverFigure: `FIG. 01 — PRIVATE VILLAS, UBUD`; coverNote: `USED BETWEEN GUESTS, ON A PHONE`.
- features (6, dengan deskripsi persis desain):
  1. `Availability calendar` — `One shared calendar across villas, synced with bookings and channel calendars.`
  2. `Quotes` — `Build and send a quote from the same screen that shows availability.`
  3. `Booking handoff` — `Move a booking from enquiry to confirmed with a clear owner at each step.`
  4. `Guest records` — `Contact history, preferences, and past stays in one place.`
  5. `Roles and permissions` — `Owners see revenue, staff see operations, nobody sees everything.`
  6. `Mobile admin` — `Works one-handed on a phone, on a slow connection, between guests.`
- section meta copy: features `06 CORE FEATURES`; stack `CHOSEN FOR ITERATION SPEED, NOT NOVELTY`;
  gallery `FIG. 02 — 04 · SELECTED SCREENS`.
- stack: FRONTEND `Next.js · TypeScript · Tailwind CSS` (`Product surface and design system`);
  BACKEND `Node.js · Prisma` (`Typed API and schema`); DATA `PostgreSQL` (`Indexed availability queries`);
  INFRASTRUCTURE `Vercel · GitHub Actions` (`Deploy and CI`); OBSERVABILITY `Sentry` (`Errors and slow queries`).
- gallery: `FIG. 02 — Availability calendar`, `FIG. 03 — Booking detail`, `FIG. 04 — QUOTE AND HANDOFF`.

**Konek Market**:
- summary: `Multi-vendor storefront with a fast, filterable catalog.`
- features: Catalog sync, Faceted filters, Seller onboarding, Checkout handoff, Search, Moderation.
- stack: FRONTEND `Next.js · TypeScript`; BACKEND `Laravel · PHP`; DATA `MySQL`;
  INFRASTRUCTURE `Vercel · Forge`; OBSERVABILITY `Sentry`.

**Nusa Collection**:
- summary: `A calm, fast brand site for a boutique hospitality group.`
- features: Story-led home, Property pages, Inquiry flow, Journal, Gallery, Multi-language ready.
- stack: FRONTEND `Next.js · Tailwind CSS`; BACKEND `Headless API`; DATA `PostgreSQL`;
  INFRASTRUCTURE `Vercel`; OBSERVABILITY `Better Stack`.

### Experiences (3)

| # | Slug | Company | Role | Period | Type | Location | Team |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | `balimmo` | Balimmo | Web Developer | 2023 — Now | full-time | Bali, Indonesia | Product + ops, 3 people |
| 02 | `freelance` | Freelance | Web Developer | 2021 — 2023 | freelance | Remote | Solo |
| 03 | `stmik-stikom` | STMIK STIKOM Indonesia | Information Systems | 2019 — 2023 | education | Denpasar, Indonesia | — |

**Balimmo** detail:
- summary: `Booking, availability, and operations tools for villa management teams across Bali. One product, built alongside the people who run it daily.`
- roles: `Junior Web Developer` (2023—2024) — `Booking flows and bug fixes. Worked from design handoffs, learned the product on real screens.`;
  `Web Developer` (2024—Now) — `Owns the booking product end to end, from schema to the last empty state.`
- responsibilities (4): `Design system` — `Set the type, spacing, and component rules the whole product now runs on.`;
  `Booking and availability` — `Designed and built the calendar, quote, and handover screens villa staff use every day.`;
  `Frontend architecture` — `Typed API layer, optimistic updates, and honest states for slow connections.`;
  `Working with operations` — `Shadowed villa managers, then turned what they said into the calendar.`
- highlights (3): `One source of truth` — `Bookings moved out of spreadsheets and WhatsApp threads into a single calendar the whole team can read.`;
  `Quotes from the screen` — `Staff build and send a quote from the same view that shows availability, instead of from memory.`;
  `A day to onboard` — `New staff learn the tool in a day, with no training deck and no shadowing week.`
- stack (4): FRONTEND `Next.js · TypeScript · Tailwind CSS` (`Product surface and design system`);
  BACKEND `Node.js · Prisma` (`Typed API and schema`); DATA `PostgreSQL` (`Availability queries and records`);
  TOOLING `Figma · GitHub · Vercel` (`Design, review, deploy`).
- section meta copy: roles `2 ROLES, ONE TEAM`; responsibilities `04 AREAS OF WORK`;
  highlights `WHAT CHANGED`; tools `DAILY WORK`; gallery `FIG. 05 — 07 · AT BALIMMO`.
- gallery: `05 — Working session, Ubud`, `06 — Villa team handover`, `07 — Field visit, Canggu`.

**Freelance**:
- summary: `Websites and internal tools for local hospitality, F&B, and service brands.`
- highlights: Repeat clients, Handover documentation, Performance budgets.

**STMIK STIKOM**:
- summary: `Bachelor's degree focused on software engineering and information systems.`
- roles kosong; `responsibilities`/`highlights` boleh kosong → section tidak dirender.

### Articles (3)

| # | Slug | Title | Category | Published | Reading | Format |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | `calendar-data-is-harder-than-it-looks` | Calendar data is harder than it looks | engineering | 2026-02-12 | 7 | Essay |
| 02 | `design-the-states-nobody-asks-for` | Design the states nobody asks for | engineering | 2026-01-28 | 6 | Essay |
| 03 | `why-i-still-reach-for-laravel` | Why I still reach for Laravel | engineering | 2026-01-14 | 5 | Essay |

Tags: `["Engineering", "Data"]`, `["Engineering", "Product"]`, `["Engineering", "Tooling"]`.
`categoryLabel`: `ENGINEERING`.
`author.bio`: `I build and maintain production systems for property, hospitality, and infrastructure teams. Currently at Balimmo Development Groups. Occasionally writing about the parts that don't fit in a case study.`

Body artikel pertama (contoh blok, dipakai apa adanya):

```ts
body: [
  { id: "intro", type: "paragraph", text: "A villa is only as available as its worst-connected channel. That sentence took twelve weeks to learn, and about three days to fix once the data model was right." },
  { id: "old-system", type: "paragraph", text: "The old system stored bookings as rows with a start date and an end date. Every question about availability then became a scan across all rows, for every villa, at every request. It worked while there were four villas and one person asking." },
  { id: "channels", type: "paragraph", text: "With ten villas and five channels it stopped working. Not because the queries were slow, although they were, but because each channel had a different idea of what a booking was. Airbnb sends a reservation. Booking.com sends a modification. Agoda sends both, sometimes in the wrong order." },
  { id: "h-nights", type: "heading", text: "Model the overlaps, not the days" },
  { id: "nights", type: "paragraph", text: "The fix was to stop treating a booking as a range and start treating it as a set of occupied nights. A night is either blocked or it is not. Channels become writers to that set, never the source of truth. A cancelled reservation frees the night; a modified one frees some and blocks others." },
  { id: "postgres", type: "paragraph", text: "Postgres does the rest. A unique index on (villa_id, night) makes a double booking impossible at the database level, not just in the UI. That single constraint removed an entire category of support requests." },
  { id: "quote", type: "quote", text: "The calendar is the product. Everything else is a form that writes to it." },
  { id: "h-again", type: "heading", text: "What I'd do again" },
  { id: "list", type: "list", ordered: false, items: [
    "Start with the night as the unit, not the booking.",
    "Let each channel write to the same set, with an audit trail per writer.",
    "Put the hard constraint in the database and treat the UI as a courtesy.",
    "Test with the calendar half-broken, because it will be.",
  ]},
  { id: "closing", type: "paragraph", text: "None of this is clever. It is the kind of design that looks obvious in hindsight, which is usually a sign it was worth doing." },
],
```

> Artikel 2 dan 3 boleh memakai body lebih pendek, tetapi minimal 6 blok agar `Prose` teruji.

### Profile

Ikuti copy desain:

- `headline`: `Websites built to earn their keep.`
- `intro`: `I'm Gede Yoga, a web developer in Bali. I build fast, accessible products for property and hospitality teams.`
- `tagline`: `FULLSTACK DEVELOPER · BALI`
- `kicker`: `INTRODUCTION`; `location`: `Bali, Indonesia`; `timezone`: `GMT+8`; `since`: `2021`.
- `focus`: `Product & frontend`; `about.focus`: `Fullstack, product engineering`; `availability`: `Open to select projects`; `currently`: `Balimmo`.
- `about.title`: `Fullstack developer in Bali, building software that has to work on a normal Tuesday.`
- `about.manifesto`: `Not the résumé version.`
- `about.intro`: `I'm Gede Yoga Permana Putra. Since 2021 I've worked across property, hospitality, and internet infrastructure — mostly on systems people depend on to do their job, where a missing field or a slow query becomes someone's problem by lunch.`
- `about.paragraphs` (4, persis desain):
  1. `I work end to end: understand the work, shape the data, build the interface, ship it, and stay around when it breaks.`
  2. `I started in 2021 at Jinom Network Indonesia, maintaining and supporting the CRM that customers and resellers used every day. That job taught me the difference between a feature that exists and a feature that survives contact with real users.`
  3. `Three years at Mari Buka Akses followed, building platforms for internet service providers: network mapping and monitoring, regional leasing, an investor reporting module, and a marketplace that helps people find an ISP near where they live. Since 2025 I've been at Balimmo Development Groups, working on property lead management and a villa management system connected to the major booking channels.`
  4. `I like the unglamorous parts — permissions, data integrity, the states nobody designs. That's usually where the product actually lives.`
- `about.teaser.title`: `I care about the last 10%.`
- `about.teaser.paragraphs` (2, untuk landing):
  1. `Four years of building for the web, most of it in property and hospitality, where a slow booking flow costs real money. I like problems where the design decision and the database query are the same conversation.`
  2. `The unglamorous parts matter most: semantic markup, keyboard access, honest loading states, and an interface that still works on bad hotel Wi-Fi.`
- `about.teaser.toolkit`: `REACT · NEXT.JS · TYPESCRIPT · LARAVEL · NODE.JS · POSTGRESQL · TAILWIND`.
- `about.principles` (3):
  1. `Understand the work first` — `Watch how people do the task today. Half the requirements are workarounds for a screen that doesn't exist yet.`
  2. `Choose boring tools` — `Laravel, Node, SQL, Docker. Tools a team can hire for, read, and debug at 2am.`
  3. `Ship small, then check` — `Short cycles with real data and real users. Fix in the next deploy, not the next quarter.`
- `about.education`: INSTIKI (2019—2023, `Information Technology Management`), SMK TI Bali Global Denpasar (2016—2019, `Software Engineering`).
- `about.elsewhere`: `Workshop — Make Your First UI Design` (`Developer Circles: Facebook · Adobe XD`);
  `Secretary` (`DIES NATALIS XII, STIKOM Indonesia (2020)`, `PARAS ICT VI, STIKOM Indonesia (2020)`).
- `about.photos`: `FIG. 02 — WORK, IN CONTEXT`, `FIG. 03 — BETWEEN RELEASES`.
- `meta` hero: CURRENTLY/BASED/FOCUS. Meta About (4) diturunkan dari `location`, `since`, `about.focus`,
  `availability`; jangan menduplikasi field.
- `socials`: LinkedIn, GitHub, Email (href `mailto:`).

### Site

- `nav`: **bukan** bagian dari `SiteConfig`; nav adalah app config di `config/nav.ts` (satu sumber).
  Urutan final: Work, About, Blog, Experience, Get in touch.
- `titleTemplate`: **bukan** bagian dari `SiteConfig`; milik `config/site.ts` (dipakai root
  `metadata.title.template`). Jangan menduplikasinya di fixtures.
- `footer.copyright`: `© 2026 GEDE YOGA PERMANA PUTRA`
- `footer.locale`: `MADE IN BALI`
- `footer.pageLabel`: `PAGE 01 — 06` (landing) — halaman lain memakai nomor section masing-masing.

## HTTP API (kontrak masa depan)

Base: `CONTENT_API_URL` (mis. `https://api.gedeyoga.com`). Semua respons JSON camelCase
sesuai skema di atas. Jika backend memakai snake_case, mapping hanya di `http-source.ts`.

| Method | Path | Query | Returns |
| --- | --- | --- | --- |
| GET | `/v1/site` | — | `SiteConfig` |
| GET | `/v1/profile` | — | `Profile` |
| GET | `/v1/projects` | `status`, `limit`, `cursor` | `Project[]` |
| GET | `/v1/projects/{slug}` | — | `Project` |
| GET | `/v1/experiences` | `status`, `limit`, `cursor` | `Experience[]` |
| GET | `/v1/experiences/{slug}` | — | `Experience` |
| GET | `/v1/articles` | `status`, `category`, `q`, `limit`, `cursor` | `ArticleSummary[]` |
| GET | `/v1/articles/{slug}` | — | `Article` |

Envelope:

```json
{
  "data": [],
  "meta": { "total": 3, "nextCursor": null },
  "version": 1
}
```

- `ArticleSummary` = `Article` tanpa `body` (untuk index & landing).
- `limit` default 20, max 100.
- `cursor` opaque (base64). Jangan expose offset.
- Filter `q` hanya untuk API; UI MVP tetap client-side.
- `status=published` default untuk publik; `draft` hanya dengan token.

Error (RFC 9457):

```json
{
  "type": "https://api.gedeyoga.com/problems/not-found",
  "title": "Not found",
  "status": 404,
  "detail": "No project with slug 'foo'."
}
```

Header:

- `Content-Type: application/json; charset=utf-8`
- `Cache-Control: public, s-maxage=300, stale-while-revalidate=86400`
- `ETag` per resource
- Auth: `Authorization: Bearer <CONTENT_API_TOKEN>` hanya untuk draft/preview.

## Caching & revalidasi

| Data | Tag | Revalidate |
| --- | --- | --- |
| site | `site` | 3600 |
| profile | `profile` | 3600 |
| projects list | `projects` | 300 |
| project detail | `project:<slug>` + `projects` | 300 |
| experiences list | `experiences` | 300 |
| experience detail | `experience:<slug>` + `experiences` | 300 |
| articles list | `articles` | 300 |
| article detail | `article:<slug>` + `articles` | 300 |

`http-source.ts`:

```ts
// src/lib/content/http-source.ts
const response = await fetch(`${env.CONTENT_API_URL}/v1/projects`, {
  headers: { Accept: "application/json", Authorization: `Bearer ${env.CONTENT_API_TOKEN}` },
  signal: AbortSignal.timeout(8000),
  next: { revalidate: 300, tags: ["projects"] },
});

if (!response.ok) throw new ContentFetchError(response.status, await response.text());
const json = await response.json();
return z.object({ data: z.array(projectSchema) }).parse(json).data;
```

Webhook `POST /api/revalidate`:

```ts
// src/app/api/revalidate/route.ts
const secret = request.headers.get("x-revalidate-secret");
if (secret !== env.REVALIDATE_SECRET) return new Response("Unauthorized", { status: 401 });

const { tags } = await request.json();
tags.forEach((tag: string) => revalidateTag(tag, "max"));
return Response.json({ revalidated: true, tags });
```

- Validasi `tags` terhadap allowlist (`projects`, `articles`, `profile`, prefix `project:`/`article:`).
- Jangan menerima `revalidatePath('/')` arbitrer dari publik.

## Aturan gambar

- `src` boleh path lokal (`/images/...`) atau URL CDN. Jangan data URI untuk konten.
- `width`/`height` adalah rasio asli, bukan ukuran render.
- `alt` wajib; untuk gambar dekoratif gunakan `alt: ""` **hanya** di komponen, bukan di skema
  (skema menolak string kosong agar tidak ada alt yang lupa diisi).
- Caption disimpan di `caption` (image) atau `figure`/`note` (gallery) — jangan digabung ke alt.
- `focalPoint` opsional untuk crop portrait.

## Format & util

| Util | Fungsi |
| --- | --- |
| `formatDate(iso, "long")` | `12 February 2026` (en-GB) |
| `formatDate(iso, "short")` | `12 Feb 2026` |
| `formatPeriod(start, end)` | `2023 — Now` / `2023 — 2024` |
| `readingTime(body)` | `Math.max(1, Math.ceil(words / 200))` |
| `absoluteUrl(path)` | gabung `NEXT_PUBLIC_SITE_URL`, tangani slash |
| `slugifyHeading(text)` | anchor h2 |

Semua formatter memakai `Intl` dan **satu** locale (`en-GB`), diekspor dari `lib/utils`.

## Menambah field (checklist)

1. Ubah `schema.ts`.
2. Tambah ke semua fixtures yang relevan.
3. Update unit test fixtures.
4. Update `http-source.ts` bila API berbeda.
5. Update komponen yang menampilkan.
6. Update dokumen ini + `05` contoh JSON bila perlu.
7. `pnpm typecheck && pnpm test`.

## Migrasi mock → API (checklist)

1. Sepakati kontrak + envelope dengan backend.
2. Implement `http-source.ts` (fetch + Zod + error).
3. Set `CONTENT_SOURCE=http` di staging.
4. Bandingkan output dengan fixtures (snapshot test opsional).
5. Pastikan `generateStaticParams` memakai data API.
6. Tambah webhook revalidate + secret.
7. Hapus mock hanya setelah produksi stabil 1 sprint (simpan sebagai fallback CI).
8. Ukur build time; jika > 5 menit, pindahkan detail page ke on-demand ISR.

## Failure modes

| Kasus | Perilaku |
| --- | --- |
| API 500 | `ContentFetchError`; halaman error; log request id |
| JSON invalid | Zod error dengan path field; jangan render |
| Field opsional hilang | default Zod; jangan `undefined` di JSX |
| Gambar 404 | `Figure` tetap menjaga rasio |
| Slug duplikat | Gagal di build/test (tambahkan assert unik) |
| Tanggal invalid | Gagal di parse; jangan fallback ke `new Date()` |
