import { expect, test } from "@playwright/test";

test("filter, pencarian, dan empty state blog", async ({ page }) => {
  await page.goto("/blog");

  await expect(page.getByText("3 ARTICLES")).toBeVisible();

  await page.getByRole("button", { name: "PROCESS" }).click();
  await expect(page.getByText("No notes in this category.")).toBeVisible();
  await expect(page).toHaveURL(/category=process/);

  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.getByText("3 ARTICLES")).toBeVisible();

  await page.getByRole("searchbox").fill("zzz");
  await expect(page.getByText("No notes match “zzz”.")).toBeVisible();
  await expect(page).toHaveURL(/q=zzz/);

  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.getByText("3 ARTICLES")).toBeVisible();
});

test("artikel merender body, author, dan artikel berikutnya", async ({ page }) => {
  await page.goto("/blog/calendar-data-is-harder-than-it-looks");

  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Calendar data is harder than it looks",
  );
  await expect(
    page.getByRole("heading", { name: "Model the overlaps, not the days" }),
  ).toBeVisible();
  await expect(page.getByText(/Written by Gede Yoga Permana Putra/)).toBeVisible();

  await page.getByRole("link", { name: /NEXT ARTICLE/ }).click();
  await expect(page).toHaveURL(/\/blog\/design-the-states-nobody-asks-for$/);
});
