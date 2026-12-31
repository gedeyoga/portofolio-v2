import type { ExperienceInput } from "@/lib/content/schema";

export const experiences: ExperienceInput[] = [
  {
    slug: "balimmo",
    company: "Balimmo",
    role: "Web Developer",
    summary:
      "Booking, availability, and operations tools for villa management teams across Bali. One product, built alongside the people who run it daily.",
    employmentType: "full-time",
    location: "Bali, Indonesia",
    team: "Product + ops, 3 people",
    period: { start: "2023", end: null, label: "2023 — Now" },
    current: true,
    roles: [
      {
        title: "Junior Web Developer",
        start: "2023",
        end: "2024",
        description:
          "Booking flows and bug fixes. Worked from design handoffs, learned the product on real screens.",
      },
      {
        title: "Web Developer",
        start: "2024",
        end: null,
        description: "Owns the booking product end to end, from schema to the last empty state.",
      },
    ],
    responsibilities: [
      {
        title: "Design system",
        description: "Set the type, spacing, and component rules the whole product now runs on.",
      },
      {
        title: "Booking and availability",
        description:
          "Designed and built the calendar, quote, and handover screens villa staff use every day.",
      },
      {
        title: "Frontend architecture",
        description: "Typed API layer, optimistic updates, and honest states for slow connections.",
      },
      {
        title: "Working with operations",
        description: "Shadowed villa managers, then turned what they said into the calendar.",
      },
    ],
    highlights: [
      {
        title: "One source of truth",
        description:
          "Bookings moved out of spreadsheets and WhatsApp threads into a single calendar the whole team can read.",
      },
      {
        title: "Quotes from the screen",
        description:
          "Staff build and send a quote from the same view that shows availability, instead of from memory.",
      },
      {
        title: "A day to onboard",
        description:
          "New staff learn the tool in a day, with no training deck and no shadowing week.",
      },
    ],
    stack: [
      {
        label: "FRONTEND",
        value: "Next.js · TypeScript · Tailwind CSS",
        note: "Product surface and design system",
      },
      { label: "BACKEND", value: "Node.js · Prisma", note: "Typed API and schema" },
      {
        label: "DATA",
        value: "PostgreSQL",
        note: "Availability queries and records",
      },
      { label: "TOOLING", value: "Figma · GitHub · Vercel", note: "Design, review, deploy" },
    ],
    gallery: [
      {
        image: {
          src: "/images/about-01@2x.webp",
          alt: "A laptop and notebook open during a Balimmo working session in Ubud.",
          width: 660,
          height: 440,
        },
        figure: "FIG. 05 — WORKING SESSION, UBUD",
        note: "SCREENS AND NOTES, SAME TABLE",
      },
      {
        image: {
          src: "/images/about-02@2x.webp",
          alt: "A villa team handover conversation outside the office.",
          width: 660,
          height: 440,
        },
        figure: "FIG. 06 — VILLA TEAM HANDOVER",
        note: "THE PART THAT ISN'T IN FIGMA",
      },
      {
        image: {
          src: "/images/hero-project@2x.webp",
          alt: "A field visit to a villa in Canggu.",
          width: 1440,
          height: 560,
        },
        figure: "FIG. 07 — FIELD VISIT, CANGGU",
        note: "CHECKING THE FLOW WHERE IT RUNS",
      },
    ],
    meta: [
      { label: "PERIOD", value: "2023 — Now" },
      { label: "LOCATION", value: "Bali, Indonesia" },
      { label: "TYPE", value: "Full-time" },
      { label: "TEAM", value: "Product + ops, 3 people" },
    ],
    order: 0,
    status: "published",
    publishedAt: "2025-03-01T00:00:00.000Z",
    updatedAt: "2026-02-01T00:00:00.000Z",
    seo: {
      title: "Balimmo — web developer",
      description:
        "Booking, availability, and operations tools for villa teams across Bali, built alongside the people who run them daily.",
    },
  },
  {
    slug: "freelance",
    company: "Freelance",
    role: "Web Developer",
    summary:
      "Websites and internal tools for local hospitality, F&B, and service brands. Usually one person, from first call to handover.",
    employmentType: "freelance",
    location: "Remote",
    team: "",
    period: { start: "2021", end: "2023", label: "2021 — 2023" },
    current: false,
    roles: [],
    responsibilities: [],
    highlights: [
      {
        title: "Repeat clients",
        description:
          "Most work came from a previous client or a recommendation, which kept the scope honest.",
      },
      {
        title: "Handover documentation",
        description:
          "Every project ended with a short written guide the next developer could actually follow.",
      },
      {
        title: "Performance budgets",
        description: "Pages were built against a size budget, not a redesign deadline.",
      },
    ],
    stack: [
      { label: "FRONTEND", value: "Next.js · Laravel Blade", note: "Sites and internal tools" },
      { label: "BACKEND", value: "Laravel · PHP", note: "Forms, auth, small APIs" },
      { label: "DATA", value: "MySQL", note: "Content and enquiries" },
      { label: "TOOLING", value: "Figma · GitHub", note: "Design and review" },
    ],
    gallery: [],
    meta: [
      { label: "PERIOD", value: "2021 — 2023" },
      { label: "LOCATION", value: "Remote" },
      { label: "TYPE", value: "Freelance" },
      { label: "TEAM", value: "Solo" },
    ],
    order: 1,
    status: "published",
    publishedAt: "2024-01-10T00:00:00.000Z",
    updatedAt: "2026-01-10T00:00:00.000Z",
    seo: {
      title: "Freelance — web developer",
      description:
        "Websites and internal tools for local hospitality, F&B, and service brands, with documentation and performance budgets.",
    },
  },
  {
    slug: "stmik-stikom",
    company: "STMIK STIKOM Indonesia",
    role: "Information Systems",
    summary: "Bachelor's degree focused on software engineering and information systems.",
    employmentType: "education",
    location: "Denpasar, Indonesia",
    team: "",
    period: { start: "2019", end: "2023", label: "2019 — 2023" },
    current: false,
    roles: [],
    responsibilities: [],
    highlights: [],
    stack: [],
    gallery: [],
    meta: [
      { label: "PERIOD", value: "2019 — 2023" },
      { label: "LOCATION", value: "Denpasar, Indonesia" },
      { label: "TYPE", value: "Education" },
      { label: "TEAM", value: "Cohort" },
    ],
    order: 2,
    status: "published",
    publishedAt: "2023-09-01T00:00:00.000Z",
    updatedAt: "2026-01-10T00:00:00.000Z",
    seo: {
      title: "STMIK STIKOM Indonesia — information systems",
      description:
        "Bachelor's degree focused on software engineering and information systems, completed in Denpasar, Bali.",
    },
  },
];
