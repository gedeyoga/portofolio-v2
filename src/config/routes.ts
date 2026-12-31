/** Satu sumber URL. Jangan menulis string route literal di komponen. */
export const routes = {
  home: "/",
  work: (slug: string) => `/work/${slug}`,
  experience: (slug: string) => `/experience/${slug}`,
  about: "/about",
  blog: "/blog",
  article: (slug: string) => `/blog/${slug}`,
  contact: "/contact",
  anchors: {
    work: "/#work",
    about: "/#about",
    experience: "/#experience",
    journal: "/#journal",
  },
} as const;
