import { expect, test } from "@playwright/test";

test("form contact menampilkan error inline lalu status stub", async ({ page }) => {
  await page.goto("/contact");

  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByText("Please fix the fields below.")).toBeVisible();
  await expect(page.getByText("Please enter at least 2 characters.")).toBeVisible();
  await expect(page.getByText("Please enter a valid email address.")).toBeVisible();
  await expect(page.getByText("Please write at least 20 characters.")).toBeVisible();

  await page.getByRole("textbox", { name: /Name/ }).fill("Gede Yoga");
  await page.getByRole("textbox", { name: /Subject/ }).fill("A new website");
  await page.getByRole("textbox", { name: /Email/ }).fill("hello@example.com");
  await page
    .getByRole("textbox", { name: /Message/ })
    .fill("I would like to discuss a project with your team in Bali.");
  await page.getByRole("button", { name: "Send message" }).click();

  await expect(page.getByRole("status")).toContainText("Thanks — form is not connected yet.");
});

test("tema bertahan setelah reload", async ({ page }) => {
  // Toggle desktop sengaja dipakai agar test identik di project desktop & mobile.
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: /^(Light|Dark)$/ });
  const wasDark = (await toggle.getAttribute("aria-pressed")) === "true";
  const expected = wasDark ? "Light" : "Dark";

  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-color", expected);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-color", expected);
});

test("halaman tidak ditemukan mengembalikan 404", async ({ page }) => {
  const response = await page.goto("/work/tidak-ada");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "That page isn’t here." })).toBeVisible();
});

test("menu mobile bisa dibuka dan ditutup dengan Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await expect(page.getByRole("button", { name: /^(Light|Dark)$/ }).first()).toBeVisible();
  const trigger = page.getByRole("button", { name: "Menu" });
  await trigger.click();
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Get in touch" }).first()).toBeVisible();

  // Tombol close HARUS ada di dalam panel: header tertutup panel (fixed z-40),
  // jadi tombol "Menu" di header tidak bisa disentuh saat panel terbuka.
  const close = page.getByRole("button", { name: "Close menu" });
  await expect(close).toBeVisible();
  await close.click();
  await expect(page.locator("#mobile-menu-panel")).toBeHidden();
  await expect(trigger).toBeFocused();

  await trigger.click();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu-panel")).toBeHidden();

  // Panel harus tetap navigasi walaupun ditutup lewat onClick link.
  await page.getByRole("button", { name: "Menu" }).click();
  await page
    .getByRole("navigation", { name: "Mobile" })
    .getByRole("link", { name: "About" })
    .click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.locator("#mobile-menu-panel")).toBeHidden();
});
