import type { ProjectInput } from "@/lib/content/schema";

export const projects: ProjectInput[] = [
  {
    slug: "balimmo",
    title: "Balimmo",
    summary: "Villa booking and operations platform for property teams across Bali.",
    dek: "A booking and operations platform for villa teams in Bali, rebuilt around availability, speed, and trust.",
    category: "PROPERTY · HOSPITALITY",
    rowCategory: "BOOKING",
    projectType: "full-time",
    client: "Balimmo",
    year: "2025",
    duration: "12 weeks",
    scope: "Web app",
    role: "Design + frontend",
    cover: {
      src: "/images/hero-project@2x.webp",
      alt: "A quiet villa exterior in Ubud used as the Balimmo project cover.",
      width: 1440,
      height: 560,
    },
    coverFigure: "FIG. 01 — PRIVATE VILLAS, UBUD",
    coverNote: "USED BETWEEN GUESTS, ON A PHONE",
    galleryMeta: "FIG. 02 — 04 · SELECTED SCREENS",
    features: [
      {
        title: "Availability calendar",
        description:
          "One shared calendar across villas, synced with bookings and channel calendars.",
      },
      {
        title: "Quotes",
        description: "Build and send a quote from the same screen that shows availability.",
      },
      {
        title: "Booking handoff",
        description: "Move a booking from enquiry to confirmed with a clear owner at each step.",
      },
      {
        title: "Guest records",
        description: "Contact history, preferences, and past stays in one place.",
      },
      {
        title: "Roles and permissions",
        description: "Owners see revenue, staff see operations, nobody sees everything.",
      },
      {
        title: "Mobile admin",
        description: "Works one-handed on a phone, on a slow connection, between guests.",
      },
    ],
    stack: [
      {
        label: "FRONTEND",
        value: "Next.js · TypeScript · Tailwind CSS",
        note: "Product surface and design system",
      },
      { label: "BACKEND", value: "Node.js · Prisma", note: "Typed API and schema" },
      { label: "DATA", value: "PostgreSQL", note: "Indexed availability queries" },
      { label: "INFRASTRUCTURE", value: "Vercel · GitHub Actions", note: "Deploy and CI" },
      { label: "OBSERVABILITY", value: "Sentry", note: "Errors and slow queries" },
    ],
    gallery: [
      {
        image: {
          src: "/images/about-01@2x.webp",
          alt: "The availability calendar open on a laptop during a working session.",
          width: 660,
          height: 440,
        },
        figure: "FIG. 02 — Availability calendar",
        note: "THE VIEW STAFF KEEP OPEN ALL DAY",
      },
      {
        image: {
          src: "/images/thumb-01@2x.webp",
          alt: "Booking detail screen with guest and stay information.",
          width: 700,
          height: 420,
        },
        figure: "FIG. 03 — Booking detail",
        note: "ONE BOOKING, ONE OWNER",
      },
      {
        image: {
          src: "/images/thumb-02@2x.webp",
          alt: "Quote and handoff screen used by the villa team.",
          width: 700,
          height: 420,
        },
        figure: "FIG. 04 — QUOTE AND HANDOFF",
        note: "FROM ENQUIRY TO CONFIRMED",
      },
    ],
    order: 0,
    status: "published",
    publishedAt: "2025-03-01T00:00:00.000Z",
    updatedAt: "2026-02-01T00:00:00.000Z",
    seo: {
      title: "Balimmo — villa booking platform",
      description:
        "A booking and operations platform for villa teams in Bali, rebuilt around availability, speed, and trust.",
    },
  },
  {
    slug: "konek-market",
    title: "Konek Market",
    summary: "Multi-vendor storefront with a fast, filterable catalog.",
    dek: "A marketplace for local sellers, built so a buyer can find the right shop before the page finishes loading.",
    category: "COMMERCE · MARKETPLACE",
    rowCategory: "MARKETPLACE",
    projectType: "freelance",
    client: "Konek",
    year: "2024",
    duration: "8 weeks",
    scope: "Storefront",
    role: "Product + frontend",
    cover: {
      src: "/images/thumb-02@2x.webp",
      alt: "The Konek Market storefront shown on a wide screen.",
      width: 700,
      height: 420,
    },
    coverFigure: "FIG. 01 — KONEK MARKET, DENPASAR",
    coverNote: "BUILT FOR SLOW CONNECTIONS",
    galleryMeta: "FIG. 02 — 04 · CATALOG AND SELLERS",
    features: [
      {
        title: "Catalog sync",
        description: "Seller catalogs sync on a schedule, with a manual queue when a feed breaks.",
      },
      {
        title: "Faceted filters",
        description: "Category, price, and location filters combine without reloading the grid.",
      },
      {
        title: "Seller onboarding",
        description: "A short, reviewed flow that gets a new seller live the same day.",
      },
      {
        title: "Checkout handoff",
        description: "Cart and buyer details pass to the seller's checkout without losing context.",
      },
      {
        title: "Search",
        description: "Typo-tolerant search over titles, tags, and seller names.",
      },
      {
        title: "Moderation",
        description: "A queue for flagged listings, with an audit trail per decision.",
      },
    ],
    stack: [
      { label: "FRONTEND", value: "Next.js · TypeScript", note: "Storefront and filters" },
      { label: "BACKEND", value: "Laravel · PHP", note: "Catalog and seller API" },
      { label: "DATA", value: "MySQL", note: "Catalog index and orders" },
      { label: "INFRASTRUCTURE", value: "Vercel · Forge", note: "Deploy and queue" },
      { label: "OBSERVABILITY", value: "Sentry", note: "Errors and failed syncs" },
    ],
    gallery: [
      {
        image: {
          src: "/images/thumb-03@2x.webp",
          alt: "A filtered product grid on the Konek Market storefront.",
          width: 700,
          height: 420,
        },
        figure: "FIG. 02 — FILTERED CATALOG",
        note: "CATEGORY, PRICE, LOCATION",
      },
      {
        image: {
          src: "/images/about-02@2x.webp",
          alt: "A seller preparing a product photo for the marketplace.",
          width: 660,
          height: 440,
        },
        figure: "FIG. 03 — SELLER ONBOARDING",
        note: "LIVE THE SAME DAY",
      },
      {
        image: {
          src: "/images/hero-project@2x.webp",
          alt: "The marketplace moderation queue on a wide display.",
          width: 1440,
          height: 560,
        },
        figure: "FIG. 04 — MODERATION QUEUE",
        note: "ONE DECISION, ONE AUDIT ENTRY",
      },
    ],
    order: 1,
    status: "published",
    publishedAt: "2024-08-01T00:00:00.000Z",
    updatedAt: "2026-01-20T00:00:00.000Z",
    seo: {
      title: "Konek Market — multi-vendor storefront",
      description:
        "A multi-vendor marketplace with a fast, filterable catalog, seller onboarding, and a checkout that gets out of the way.",
    },
  },
  {
    slug: "nusa-collection",
    title: "Nusa Collection",
    summary: "A calm, fast brand site for a boutique hospitality group.",
    dek: "A brand site for a boutique hospitality group, built around story-led property pages and a direct inquiry flow.",
    category: "HOSPITALITY · BRAND",
    rowCategory: "BRAND SITE",
    projectType: "freelance",
    client: "Nusa Collection",
    year: "2024",
    duration: "6 weeks",
    scope: "Brand site",
    role: "Design + build",
    cover: {
      src: "/images/thumb-03@2x.webp",
      alt: "The Nusa Collection brand site shown on a wide screen.",
      width: 700,
      height: 420,
    },
    coverFigure: "FIG. 01 — NUSA COLLECTION, CANGGU",
    coverNote: "PHOTOGRAPHY FIRST, NOISE LAST",
    galleryMeta: "FIG. 02 — 04 · PROPERTY PAGES",
    features: [
      {
        title: "Story-led home",
        description:
          "A single scroll that introduces the group, its villas, and the people behind them.",
      },
      {
        title: "Property pages",
        description: "Each property gets its own page with rooms, rates, and a direct inquiry.",
      },
      {
        title: "Inquiry flow",
        description: "A short form that lands in the team's inbox with the property attached.",
      },
      {
        title: "Journal",
        description: "Notes and seasonal updates edited without a developer.",
      },
      {
        title: "Gallery",
        description: "Full-width photography with captions and no layout shift.",
      },
      {
        title: "Multi-language ready",
        description: "Copy structured per locale, ready for a second language.",
      },
    ],
    stack: [
      { label: "FRONTEND", value: "Next.js · Tailwind CSS", note: "Brand site and gallery" },
      { label: "BACKEND", value: "Headless API", note: "Editorial content" },
      { label: "DATA", value: "PostgreSQL", note: "Properties and inquiries" },
      { label: "INFRASTRUCTURE", value: "Vercel", note: "Deploy and previews" },
      { label: "OBSERVABILITY", value: "Better Stack", note: "Uptime and logs" },
    ],
    gallery: [
      {
        image: {
          src: "/images/about-01@2x.webp",
          alt: "A property interior photographed for the Nusa Collection website.",
          width: 660,
          height: 440,
        },
        figure: "FIG. 02 — PROPERTY PAGE",
        note: "ROOMS, RATES, INQUIRY",
      },
      {
        image: {
          src: "/images/about-02@2x.webp",
          alt: "A quiet exterior view from one of the Nusa Collection properties.",
          width: 660,
          height: 440,
        },
        figure: "FIG. 03 — GALLERY",
        note: "FULL-WIDTH PHOTOGRAPHY",
      },
      {
        image: {
          src: "/images/hero-project@2x.webp",
          alt: "The Nusa Collection home page on a wide screen.",
          width: 1440,
          height: 560,
        },
        figure: "FIG. 04 — STORY-LED HOME",
        note: "ONE SCROLL, ONE GROUP",
      },
    ],
    order: 2,
    status: "published",
    publishedAt: "2024-11-01T00:00:00.000Z",
    updatedAt: "2026-01-10T00:00:00.000Z",
    seo: {
      title: "Nusa Collection — boutique hospitality site",
      description:
        "A calm, fast brand site for a boutique hospitality group, built around story-led property pages and a simple inquiry flow.",
    },
  },
];
