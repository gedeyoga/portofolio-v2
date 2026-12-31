import { expect, test } from "@playwright/test";

test("landing menampilkan hero dan menuju detail project berikutnya", async ({ page }) => {
  // Nav inline hanya tampil di >=1024px; paksa viewport agar test sama di kedua project.
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Websites built to earn their keep.",
  );
  await expect(page.getByRole("link", { name: "Work", exact: true })).toBeVisible();

  await page.getByRole("link", { name: "Work", exact: true }).click();
  await expect(page).toHaveURL(/#work$/);

  await page
    .getByRole("link", { name: /Balimmo/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/work\/balimmo$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Balimmo");

  await page.getByRole("link", { name: /NEXT PROJECT/ }).click();
  await expect(page).toHaveURL(/\/work\/konek-market$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Konek Market");
});

test("tentang dan experience tampil", async ({ page }) => {
  await page.goto("/about");
  await expect(page.getByRole("heading", { name: /Not the résumé version/ })).toBeVisible();
  await expect(page.getByText("INSTIKI")).toBeVisible();

  await page.goto("/experience/balimmo");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Balimmo");
  await expect(page.getByText("2 ROLES, ONE TEAM")).toBeVisible();
});
