import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about",
  "/work/balimmo",
  "/experience/balimmo",
  "/blog",
  "/blog/calendar-data-is-harder-than-it-looks",
  "/contact",
];

for (const mode of ["light", "dark"] as const) {
  for (const route of routes) {
    test(`axe ${mode} ${route}`, async ({ page }) => {
      await page.addInitScript(
        (theme) => {
          localStorage.setItem("theme", theme);
        },
        mode === "dark" ? "dark" : "light",
      );

      await page.goto(route);

      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();

      const serious = results.violations.filter(
        (violation) => violation.impact === "critical" || violation.impact === "serious",
      );

      expect(serious).toEqual([]);
    });
  }
}
