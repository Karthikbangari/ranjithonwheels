import { test, expect } from "@playwright/test";

test.describe("the ride globe", () => {
  test("opens on today, and the slider rides the route country by country", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const hero = page.locator("#hero");
    const slider = hero.getByRole("slider");
    await expect(slider).toHaveAttribute("aria-valuetext", "United Arab Emirates, country 36");
    await slider.fill("0");
    await expect(slider).toHaveAttribute("aria-valuetext", "India, country 1");
    await expect(hero.getByRole("link", { name: "India" })).toHaveAttribute("href", "/journey/india");
  });

  test("the opening ride ends on today's country", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    await expect(page.locator("#hero").getByRole("slider")).toHaveAttribute(
      "aria-valuetext",
      "United Arab Emirates, country 36",
      { timeout: 12_000 },
    );
  });
});

test.describe("the globe without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("still shows the finished globe and the headline", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("img", { name: /Globe showing the route/ })).toBeVisible();
  });
});
