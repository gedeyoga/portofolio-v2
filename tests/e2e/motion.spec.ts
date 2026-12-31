import { expect, test } from "@playwright/test";

async function selectedWork(page: import("@playwright/test").Page) {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const link = page.getByRole("link", { name: /Selected work/ });
  return {
    link,
    underline: link.locator(".motion-underline"),
    arrow: link.locator(".motion-arrow"),
  };
}

test("reduced motion: tidak ada gerak, tapi feedback warna tetap ada", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const { link, underline, arrow } = await selectedWork(page);

  const before = await underline.evaluate((el) => getComputedStyle(el).textDecorationColor);
  await link.hover();

  await expect
    .poll(() => underline.evaluate((el) => getComputedStyle(el).textDecorationColor))
    .not.toBe(before);
  expect(await arrow.evaluate((el) => getComputedStyle(el).transform)).toBe("none");
});

test("tanpa reduced motion: arrow bergeser 2px saat hover", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const { link, arrow } = await selectedWork(page);

  await link.hover();
  await expect
    .poll(() => arrow.evaluate((el) => getComputedStyle(el).transform))
    .toBe("matrix(1, 0, 0, 1, 2, 0)");
});

test("animasi masuk menu mobile mengikuti preferensi motion", async ({ page }) => {
  for (const [mode, expected] of [
    ["reduce", "none"],
    ["no-preference", "motion-menu-in"],
  ] as const) {
    await page.emulateMedia({ reducedMotion: mode });
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByRole("button", { name: "Menu" }).click();

    const animation = await page
      .locator("#mobile-menu-panel")
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(animation).toBe(expected);
  }
});
