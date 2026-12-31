import { routes } from "./routes";

/** 5 item nav desktop & mobile. Label mono uppercase, teks asli tetap di DOM. */
export const navItems = [
  { label: "Work", href: routes.anchors.work, match: "work" },
  { label: "About", href: routes.about, match: "about" },
  { label: "Blog", href: routes.blog, match: "blog" },
  { label: "Experience", href: routes.anchors.experience, match: "experience" },
  { label: "Get in touch", href: routes.contact, match: "contact" },
] as const;

export type NavItem = (typeof navItems)[number];
