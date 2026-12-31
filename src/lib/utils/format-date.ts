const LOCALE = "en-GB";

/** Satu formatter untuk seluruh situs. Tanggal disimpan UTC, ditampilkan UTC. */
export function formatDate(iso: string, style: "long" | "short" = "long"): string {
  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid ISO date: ${iso}`);
  }

  const options: Intl.DateTimeFormatOptions =
    style === "long"
      ? { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }
      : { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" };

  return new Intl.DateTimeFormat(LOCALE, options).format(date);
}

export function formatPeriod(start: string, end: string | null): string {
  return `${start} — ${end ?? "Now"}`;
}

/** Tanggal untuk <time dateTime> dan JSON-LD; tidak pernah "hari ini". */
export function toIsoDate(iso: string): string {
  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid ISO date: ${iso}`);
  }

  return date.toISOString();
}
