import { test, expect } from "@playwright/test";

test.describe("support page", () => {
  test("offers the one payment method that works, with no dead buttons or internal labels", async ({ page }) => {
    await page.goto("/support");
    await expect(page.getByText("7020346416@ybl", { exact: true })).toBeVisible();
    await expect(page.getByRole("img", { name: /UPI QR code.*7020346416@ybl/ })).toBeVisible();
    await expect(page.getByRole("link", { name: "Pay with UPI" })).toHaveAttribute("href", /pa=7020346416@ybl&/);
    expect(await page.content()).not.toMatch(/axl|oksbi/);
    await expect(page.locator("main button:disabled")).toHaveCount(0);
    expect(await page.locator("main").innerText()).not.toMatch(/coming soon|REPLACE_ME|the owner/i);
  });

  test("the QR code is never transformed, filtered, clipped or rounded", async ({ page }) => {
    await page.goto("/support");
    const qr = page.getByRole("img", { name: /UPI QR code.*7020346416@ybl/ });
    const style = await qr.evaluate((el) => {
      const s = getComputedStyle(el);
      return [s.transform, s.filter, s.borderRadius, s.clipPath, s.opacity];
    });
    expect(style).toEqual(["none", "none", "0px", "none", "1"]);
  });

  test("choosing an amount makes a code for that amount, and rejects a bad one", async ({ page }) => {
    await page.goto("/support");
    await page.getByRole("button", { name: "₹500" }).click();
    await expect(page.getByText("Scan to pay ₹500")).toBeVisible();
    await expect(page.getByRole("link", { name: "Pay with UPI" })).toHaveAttribute("href", /am=500/);
    await page.getByRole("button", { name: "Custom" }).click();
    await page.getByLabel("Custom amount in rupees").fill("-5");
    await expect(page.locator("main").getByRole("alert")).toBeVisible();
  });

  test("FAQ accordion opens on click", async ({ page }) => {
    await page.goto("/support");
    const firstQuestion = page.locator("summary").first();
    await firstQuestion.click();
    const firstItem = page.locator("details").first();
    await expect(firstItem).toHaveAttribute("open", "");
  });
});
