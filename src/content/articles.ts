import type { ArticleInput, Author } from "@/lib/content/schema";

const author: Author = {
  name: "Gede Yoga Permana Putra",
  role: "Fullstack developer",
  bio: "I build and maintain production systems for property, hospitality, and infrastructure teams. Currently at Balimmo Development Groups. Occasionally writing about the parts that don't fit in a case study.",
  email: "igdyogapermana@gmail.com",
  avatar: {
    src: "/images/portrait-gede-yoga.webp",
    alt: "Portrait of Gede Yoga, the author.",
    width: 350,
    height: 330,
  },
};

export const articles: ArticleInput[] = [
  {
    slug: "calendar-data-is-harder-than-it-looks",
    title: "Calendar data is harder than it looks",
    dek: "Five booking channels, ten villas, one source of truth. Notes from rebuilding availability for a villa management system.",
    category: "engineering",
    categoryLabel: "ENGINEERING",
    tags: ["Engineering", "Data"],
    publishedAt: "2026-02-12T00:00:00.000Z",
    updatedAt: "2026-02-12T00:00:00.000Z",
    format: "Essay",
    location: "Bali, Indonesia",
    hero: {
      src: "/images/hero-project@2x.webp",
      alt: "A villa exterior in Ubud, photographed between guest stays.",
      width: 1440,
      height: 560,
    },
    heroFigure: "FIG. 01 — PRIVATE VILLAS, UBUD",
    heroNote: "THE CALENDAR IS THE PRODUCT",
    body: [
      {
        id: "intro",
        type: "paragraph",
        text: "A villa is only as available as its worst-connected channel. That sentence took twelve weeks to learn, and about three days to fix once the data model was right.",
      },
      {
        id: "old-system",
        type: "paragraph",
        text: "The old system stored bookings as rows with a start date and an end date. Every question about availability then became a scan across all rows, for every villa, at every request. It worked while there were four villas and one person asking.",
      },
      {
        id: "channels",
        type: "paragraph",
        text: "With ten villas and five channels it stopped working. Not because the queries were slow, although they were, but because each channel had a different idea of what a booking was. Airbnb sends a reservation. Booking.com sends a modification. Agoda sends both, sometimes in the wrong order.",
      },
      { id: "h-nights", type: "heading", text: "Model the overlaps, not the days" },
      {
        id: "nights",
        type: "paragraph",
        text: "The fix was to stop treating a booking as a range and start treating it as a set of occupied nights. A night is either blocked or it is not. Channels become writers to that set, never the source of truth. A cancelled reservation frees the night; a modified one frees some and blocks others.",
      },
      {
        id: "postgres",
        type: "paragraph",
        text: "Postgres does the rest. A unique index on (villa_id, night) makes a double booking impossible at the database level, not just in the UI. That single constraint removed an entire category of support requests.",
      },
      {
        id: "quote",
        type: "quote",
        text: "The calendar is the product. Everything else is a form that writes to it.",
      },
      { id: "h-again", type: "heading", text: "What I'd do again" },
      {
        id: "list",
        type: "list",
        ordered: false,
        items: [
          "Start with the night as the unit, not the booking.",
          "Let each channel write to the same set, with an audit trail per writer.",
          "Put the hard constraint in the database and treat the UI as a courtesy.",
          "Test with the calendar half-broken, because it will be.",
        ],
      },
      {
        id: "closing",
        type: "paragraph",
        text: "None of this is clever. It is the kind of design that looks obvious in hindsight, which is usually a sign it was worth doing.",
      },
    ],
    author,
    relatedSlugs: ["design-the-states-nobody-asks-for", "why-i-still-reach-for-laravel"],
    status: "published",
    seo: {
      title: "Calendar data is harder than it looks",
      description:
        "Five booking channels, ten villas, one source of truth. Notes from rebuilding availability for a villa management system.",
    },
  },
  {
    slug: "design-the-states-nobody-asks-for",
    title: "Design the states nobody asks for",
    dek: "The states that ship last are the ones people remember. A short note on designing for empty, slow, and broken.",
    category: "engineering",
    categoryLabel: "ENGINEERING",
    tags: ["Engineering", "Product"],
    publishedAt: "2026-01-28T00:00:00.000Z",
    updatedAt: "2026-01-28T00:00:00.000Z",
    format: "Essay",
    location: "Bali, Indonesia",
    hero: {
      src: "/images/about-01@2x.webp",
      alt: "An open notebook and laptop on a work table in Ubud.",
      width: 660,
      height: 440,
    },
    heroFigure: "FIG. 01 — WORK, IN CONTEXT",
    heroNote: "EMPTY SCREENS ARE ALSO SCREENS",
    body: [
      {
        id: "intro",
        type: "paragraph",
        text: "A design file usually shows the happy path: data present, connection fast, every list full. Real users arrive through the other door, with an empty search, a slow phone, and a request that just failed.",
      },
      {
        id: "empty",
        type: "paragraph",
        text: "An empty state is not a blank rectangle with a small icon. It is the moment a person needs to know whether the product is broken or whether the answer is simply no. The copy has to say which one it is.",
      },
      {
        id: "loading",
        type: "paragraph",
        text: "Loading states have the same job. A skeleton that holds the right shape tells someone the page is working; a spinner on a white background tells them nothing and invites a second click.",
      },
      {
        id: "h-honest",
        type: "heading",
        text: "Honest states, not decorative ones",
      },
      {
        id: "honest",
        type: "paragraph",
        text: "Write the error where the error happened. A summary at the top of a form is useful, but the field that failed still needs its own sentence, an aria-invalid attribute, and a description that a screen reader can find.",
      },
      {
        id: "callout",
        type: "callout",
        title: "A useful question",
        text: "If the request fails in the middle of this screen, what does the user still know? Design that answer first.",
      },
      {
        id: "quote",
        type: "quote",
        text: "The state nobody asked for is the state that earns the trust.",
      },
      { id: "h-check", type: "heading", text: "A short checklist" },
      {
        id: "list",
        type: "list",
        ordered: true,
        items: [
          "What appears when there is no data yet?",
          "What appears when the request fails?",
          "What stays on screen while it is loading?",
          "Can a keyboard user reach the way out?",
        ],
      },
      {
        id: "closing",
        type: "paragraph",
        text: "None of this needs a new component. It needs the last ten percent of attention, which is the part that decides whether a product feels finished.",
      },
    ],
    author,
    relatedSlugs: ["calendar-data-is-harder-than-it-looks", "why-i-still-reach-for-laravel"],
    status: "published",
    seo: {
      title: "Design the states nobody asks for",
      description:
        "Loading, empty, error, and slow connections: the interface states that decide whether a product feels finished or fragile.",
    },
  },
  {
    slug: "why-i-still-reach-for-laravel",
    title: "Why I still reach for Laravel",
    dek: "Laravel is not exciting, and that is the point. A note on boring tools and teams that have to live with them.",
    category: "engineering",
    categoryLabel: "ENGINEERING",
    tags: ["Engineering", "Tooling"],
    publishedAt: "2026-01-14T00:00:00.000Z",
    updatedAt: "2026-01-14T00:00:00.000Z",
    format: "Essay",
    location: "Bali, Indonesia",
    hero: {
      src: "/images/thumb-03@2x.webp",
      alt: "A storefront interface used during a Laravel-based marketplace build.",
      width: 700,
      height: 420,
    },
    heroFigure: "FIG. 01 — MARKETPLACE BUILD, DENPASAR",
    heroNote: "CHOSEN FOR ITERATION SPEED",
    body: [
      {
        id: "intro",
        type: "paragraph",
        text: "Every few months a new stack promises to remove all ceremony from web work. I try it, learn something, and usually come back to the same two languages and one database.",
      },
      {
        id: "boring",
        type: "paragraph",
        text: "Laravel is not beautiful in the way a small functional library is beautiful. It is consistent. Routes, validation, queues, and migrations are where you expect them, which matters when three people share a codebase and nobody has time to become an expert in the framework.",
      },
      { id: "h-hire", type: "heading", text: "Tools a team can hire for" },
      {
        id: "hire",
        type: "paragraph",
        text: "A stack is a staffing decision. If the next developer has to spend a week learning the tooling before they can change a form, that week comes out of the product. Boring tools shorten that distance.",
      },
      {
        id: "callout",
        type: "callout",
        title: "The 2am test",
        text: "Can someone on call read the logs, find the query, and explain the failure without waking the person who wrote it?",
      },
      {
        id: "list",
        type: "list",
        ordered: false,
        items: [
          "Prefer conventions over configuration when the conventions fit.",
          "Keep the database close to the application code.",
          "Write the handover guide while the decisions are still fresh.",
        ],
      },
      { id: "h-when", type: "heading", text: "When not to" },
      {
        id: "when",
        type: "paragraph",
        text: "A static brand site does not need a server framework. A real-time product might need something else entirely. The point is not to use Laravel everywhere; it is to choose it deliberately and know the cost.",
      },
      {
        id: "closing",
        type: "paragraph",
        text: "Novelty is easy to justify in a demo. In year two, predictability is the feature people thank you for.",
      },
    ],
    author,
    relatedSlugs: ["calendar-data-is-harder-than-it-looks", "design-the-states-nobody-asks-for"],
    status: "published",
    seo: {
      title: "Why I still reach for Laravel",
      description:
        "Boring tools are a feature. Notes on Laravel, long-lived teams, and choosing a stack you can debug at two in the morning.",
    },
  },
  {
    // Draft sengaja disimpan di fixtures untuk menguji filter di accessor.
    slug: "notes-on-postgres-indexes",
    title: "Notes on Postgres indexes",
    dek: "A working draft about composite indexes, query plans, and when an index is not the answer.",
    category: "tooling",
    categoryLabel: "TOOLING",
    tags: ["Engineering", "Data"],
    publishedAt: "2026-03-02T00:00:00.000Z",
    updatedAt: "2026-03-02T00:00:00.000Z",
    format: "Note",
    location: "Bali, Indonesia",
    hero: {
      src: "/images/thumb-01@2x.webp",
      alt: "A screen showing a query plan during database work.",
      width: 700,
      height: 420,
    },
    heroFigure: "FIG. 01 — QUERY PLAN, WORKING DRAFT",
    heroNote: "",
    body: [
      {
        id: "intro",
        type: "paragraph",
        text: "An index is an answer to a specific question. Before adding one, write down the question you are asking the database on every request.",
      },
      {
        id: "h-plan",
        type: "heading",
        text: "Read the plan first",
      },
      {
        id: "plan",
        type: "paragraph",
        text: "A sequential scan on a small table is often faster than an index lookup. The plan will tell you that, if you let it.",
      },
    ],
    author,
    relatedSlugs: ["calendar-data-is-harder-than-it-looks"],
    status: "draft",
    seo: {
      title: "Notes on Postgres indexes",
      description:
        "A working draft about composite indexes, query plans, and the moments when adding an index is not the right answer.",
    },
  },
];
