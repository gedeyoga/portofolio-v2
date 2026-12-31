import { env } from "./env";

/** Identitas teknis. Konten (profil, footer, og image) berasal dari content layer. */
export const site = {
  name: "Gede Yoga",
  url: env.NEXT_PUBLIC_SITE_URL,
  titleTemplate: "%s — Gede Yoga",
  locale: "en",
} as const;
