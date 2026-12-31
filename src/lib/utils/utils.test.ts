import { describe, expect, it } from "vitest";

import { filterArticles } from "./article-filter";
import { absoluteUrl } from "./absolute-url";
import { formatDate, formatPeriod } from "./format-date";
import { countWords, readingTime } from "./reading-time";
import { slugifyHeading } from "./slugify-heading";

describe("formatDate", () => {
  it("memakai en-GB dan UTC", () => {
    expect(formatDate("2026-02-12T00:00:00.000Z")).toBe("12 February 2026");
    expect(formatDate("2026-02-12T00:00:00.000Z", "short")).toBe("12 Feb 2026");
  });

  it("menolak tanggal invalid", () => {
    expect(() => formatDate("not-a-date")).toThrow("Invalid ISO date");
  });
});

describe("formatPeriod", () => {
  it("memakai Now untuk end null", () => {
    expect(formatPeriod("2023", null)).toBe("2023 — Now");
    expect(formatPeriod("2021", "2023")).toBe("2021 — 2023");
  });
});

describe("readingTime", () => {
  const body = [
    {
      id: "1",
      type: "paragraph" as const,
      text: Array.from({ length: 210 }, () => "word").join(" "),
    },
  ];

  it("menghitung kata dan membulatkan 200 wpm ke atas", () => {
    expect(countWords(body)).toBe(210);
    expect(readingTime(body)).toBe(2);
    expect(readingTime([])).toBe(1);
  });
});

describe("absoluteUrl", () => {
  it("menggabungkan base dan path tanpa slash ganda", () => {
    expect(absoluteUrl("/blog")).toBe("http://localhost:3000/blog");
    expect(absoluteUrl()).toBe("http://localhost:3000");
  });
});

describe("slugifyHeading", () => {
  it("menghasilkan anchor lowercase-kebab-case", () => {
    expect(slugifyHeading("Model the overlaps, not the days")).toBe(
      "model-the-overlaps-not-the-days",
    );
  });
});

describe("filterArticles", () => {
  const articles = [
    {
      title: "Calendar data",
      dek: "Availability",
      tags: ["Data"],
      category: "engineering" as const,
    },
    { title: "Laravel", dek: "Tooling notes", tags: ["PHP"], category: "tooling" as const },
  ];

  it("mencari title/dek/tags secara case-insensitive", () => {
    expect(filterArticles(articles, { query: "DATA" })).toHaveLength(1);
    expect(filterArticles(articles, { query: "php" })).toHaveLength(1);
  });

  it("memfilter kategori dan mengembalikan array kosong", () => {
    expect(filterArticles(articles, { category: "engineering" })).toHaveLength(1);
    expect(filterArticles(articles, { category: "process" })).toEqual([]);
  });
});
