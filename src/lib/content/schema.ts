import { z } from "zod";

/**
 * Satu sumber tipe konten. UI memakai `z.infer`, bukan interface duplikat.
 * Mengubah bentuk data = ubah file ini + fixtures + test + http-source.
 */
export const slugSchema = z
  .string()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "lowercase-kebab-case only");

export const isoDateSchema = z.string().datetime({ offset: true });

export const statusSchema = z.enum(["draft", "published"]);

export const imageSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  blurDataURL: z.string().optional(),
  caption: z.string().optional(),
  credit: z.string().optional(),
  focalPoint: z.object({ x: z.number().min(0).max(1), y: z.number().min(0).max(1) }).optional(),
});

export const seoSchema = z.object({
  title: z.string().min(1).max(60),
  description: z.string().min(50).max(160),
  ogImage: imageSchema.optional(),
  noindex: z.boolean().default(false),
});

export const metaItemSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});

export const actionLinkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  external: z.boolean().default(false),
  icon: z.enum(["none", "arrow-right", "arrow-up-right", "arrow-down"]).default("none"),
});

export const stackItemSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
  note: z.string().default(""),
});

export const highlightSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
});

/* ---------------------------------- Work --------------------------------- */

export const projectSchema = z.object({
  slug: slugSchema,
  title: z.string().min(1),
  summary: z.string().min(1),
  dek: z.string().min(1),
  category: z.string().min(1),
  rowCategory: z.string().min(1),
  projectType: z.enum(["full-time", "freelance", "personal", "collaboration"]),
  client: z.string().min(1),
  year: z.string().min(4).max(9),
  duration: z.string().min(1),
  scope: z.string().min(1),
  role: z.string().min(1),
  cover: imageSchema,
  coverFigure: z.string().min(1),
  coverNote: z.string().default(""),
  galleryMeta: z.string().default(""),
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
    start: z.string().min(4),
    end: z.string().nullable(),
    label: z.string().min(4),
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
  categoryLabel: z.string().min(1),
  tags: z.array(z.string().min(1)).min(1),
  publishedAt: isoDateSchema,
  updatedAt: isoDateSchema,
  format: z.string().min(1),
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
  name: z.string().min(1),
  fullName: z.string().min(1),
  wordmark: z.string().min(1),
  headline: z.string().min(1),
  kicker: z.string().min(1),
  tagline: z.string().min(1),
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
    focus: z.string().min(1),
    paragraphs: z.array(z.string().min(1)).min(1),
    manifesto: z.string().min(1),
    teaser: z.object({
      title: z.string().min(1),
      paragraphs: z.array(z.string().min(1)).min(1),
      toolkit: z.array(z.string().min(1)).min(1),
    }),
    principles: z.array(highlightSchema).min(1),
    elsewhere: z
      .array(
        z.object({
          label: z.string().min(1),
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
/** Tipe output = domain yang dipakai UI. */
export type Project = z.infer<typeof projectSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Article = z.infer<typeof articleSchema>;
export type ArticleSummary = Omit<Article, "body">;
export type ArticleBlock = z.infer<typeof articleBlockSchema>;
export type Author = z.infer<typeof authorSchema>;
export type Profile = z.infer<typeof profileSchema>;
export type SiteConfig = z.infer<typeof siteConfigSchema>;

/** Fixtures memakai tipe input: field dengan Zod `.default()` boleh dihilangkan. */
export type ProjectInput = z.input<typeof projectSchema>;
export type ExperienceInput = z.input<typeof experienceSchema>;
export type ArticleInput = z.input<typeof articleSchema>;
export type ProfileInput = z.input<typeof profileSchema>;
export type SiteConfigInput = z.input<typeof siteConfigSchema>;
export type ArticleCategory = z.infer<typeof articleCategorySchema>;
export type ActionLink = z.infer<typeof actionLinkSchema>;
export type MetaItem = z.infer<typeof metaItemSchema>;
export type Highlight = z.infer<typeof highlightSchema>;
export type StackItem = z.infer<typeof stackItemSchema>;
export type GalleryItem = Project["gallery"][number];
