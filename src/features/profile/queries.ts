import type { MetaItem, Profile } from "@/lib/content/schema";

/** Metadata hero diturunkan dari profil, bukan field duplikat di fixtures. */
export function getHeroMeta(profile: Profile): MetaItem[] {
  return [
    { label: "CURRENTLY", value: profile.currently },
    { label: "BASED", value: profile.location },
    { label: "FOCUS", value: profile.focus },
  ];
}
