import type { ProfileInput } from "@/lib/content/schema";

export const profile: ProfileInput = {
  name: "Gede Yoga",
  fullName: "Gede Yoga Permana Putra",
  wordmark: "Gede Yoga",
  headline: "Websites built to earn their keep.",
  kicker: "INTRODUCTION",
  tagline: "FULLSTACK DEVELOPER · BALI",
  intro:
    "I'm Gede Yoga, a web developer in Bali. I build fast, accessible products for property and hospitality teams.",
  location: "Bali, Indonesia",
  timezone: "GMT+8",
  since: "2021",
  focus: "Product & frontend",
  currently: "Balimmo",
  availability: "Open to select projects",
  email: "igdyogapermana@gmail.com",
  portrait: {
    src: "/images/portrait-gede-yoga.webp",
    alt: "Gede Yoga, photographed in Bali in a plain collared shirt.",
    width: 350,
    height: 330,
  },
  about: {
    title: "Fullstack developer in Bali, building software that has to work on a normal Tuesday.",
    intro:
      "I'm Gede Yoga Permana Putra. Since 2021 I've worked across property, hospitality, and internet infrastructure — mostly on systems people depend on to do their job, where a missing field or a slow query becomes someone's problem by lunch.",
    focus: "Fullstack, product engineering",
    paragraphs: [
      "I work end to end: understand the work, shape the data, build the interface, ship it, and stay around when it breaks.",
      "I started in 2021 at Jinom Network Indonesia, maintaining and supporting the CRM that customers and resellers used every day. That job taught me the difference between a feature that exists and a feature that survives contact with real users.",
      "Three years at Mari Buka Akses followed, building platforms for internet service providers: network mapping and monitoring, regional leasing, an investor reporting module, and a marketplace that helps people find an ISP near where they live. Since 2025 I've been at Balimmo Development Groups, working on property lead management and a villa management system connected to the major booking channels.",
      "I like the unglamorous parts — permissions, data integrity, the states nobody designs. That's usually where the product actually lives.",
    ],
    manifesto: "Not the résumé version.",
    teaser: {
      title: "I care about the last 10%.",
      paragraphs: [
        "Four years of building for the web, most of it in property and hospitality, where a slow booking flow costs real money. I like problems where the design decision and the database query are the same conversation.",
        "The unglamorous parts matter most: semantic markup, keyboard access, honest loading states, and an interface that still works on bad hotel Wi-Fi.",
      ],
      toolkit: ["React", "Next.js", "TypeScript", "Laravel", "Node.js", "PostgreSQL", "Tailwind"],
    },
    principles: [
      {
        title: "Understand the work first",
        description:
          "Watch how people do the task today. Half the requirements are workarounds for a screen that doesn't exist yet.",
      },
      {
        title: "Choose boring tools",
        description:
          "Laravel, Node, SQL, Docker. Tools a team can hire for, read, and debug at 2am.",
      },
      {
        title: "Ship small, then check",
        description:
          "Short cycles with real data and real users. Fix in the next deploy, not the next quarter.",
      },
    ],
    elsewhere: [
      {
        label: "Workshop — Make Your First UI Design",
        items: ["Developer Circles: Facebook · Adobe XD"],
      },
      {
        label: "Secretary",
        items: [
          "DIES NATALIS XII, STIKOM Indonesia (2020)",
          "PARAS ICT VI, STIKOM Indonesia (2020)",
        ],
      },
    ],
    education: [
      {
        institution: "INSTIKI",
        program: "Information Technology Management",
        period: "2019 — 2023",
        note: "Denpasar, Bali",
      },
      {
        institution: "SMK TI Bali Global Denpasar",
        program: "Software Engineering",
        period: "2016 — 2019",
        note: "Denpasar, Bali",
      },
    ],
    photos: [
      {
        image: {
          src: "/images/about-01@2x.webp",
          alt: "A desk with a laptop, notebook, and coffee during a working session in Ubud.",
          width: 660,
          height: 440,
        },
        figure: "FIG. 02 — WORK, IN CONTEXT",
      },
      {
        image: {
          src: "/images/about-02@2x.webp",
          alt: "A quiet street in Bali between project releases.",
          width: 660,
          height: 440,
        },
        figure: "FIG. 03 — BETWEEN RELEASES",
      },
    ],
  },
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/gedeyoga",
      external: true,
      icon: "arrow-up-right",
    },
    {
      label: "GitHub",
      href: "https://github.com/gedeyoga",
      external: true,
      icon: "arrow-up-right",
    },
    {
      label: "Email",
      href: "mailto:igdyogapermana@gmail.com",
      external: false,
      icon: "arrow-right",
    },
  ],
  seo: {
    title: "Fullstack developer in Bali",
    description:
      "Fullstack developer in Bali, building software that has to work on a normal Tuesday. Currently at Balimmo.",
    ogImage: {
      src: "/og-default.png",
      alt: "Gede Yoga — fullstack developer in Bali.",
      width: 1200,
      height: 630,
    },
  },
};
