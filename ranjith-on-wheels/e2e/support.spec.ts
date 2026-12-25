import { test, expect } from "@playwright/test";

test.describe("support page", () => {
  test("offers the one payment method that works, with no dead buttons or internal labels", async ({ page }) => {
    await page.goto("/support");
    await expect(page.getByText("7020346416@ybl")).toBeVisible();
    await expect(page.getByAltText(/UPI QR code/)).toBeVisible();
    await expect(page.locator("main button:disabled")).toHaveCount(0);
    expect(await page.locator("main").innerText()).not.toMatch(/coming soon|REPLACE_ME|the owner/i);
  });

  test("the original QR photograph is never transformed, filtered, clipped or rounded", async ({ page }) => {
    await page.goto("/support");
    const qr = page.getByAltText(/UPI QR code/);
    const style = await qr.evaluate((el) => {
      const s = getComputedStyle(el);
      return [s.transform, s.filter, s.borderRadius, s.clipPath, s.opacity];
    });
    expect(style).toEqual(["none", "none", "0px", "none", "1"]);
  });

  test("never claims a payment succeeded", async ({ page }) => {
    await page.goto("/support/success");
    const body = await page.locator("body").innerText();
    expect(body).not.toMatch(/payment (was )?successful/i);
    expect(body).toMatch(/does not verify or record payments/i);
  });

  test("cancel page confirms no charge was made", async ({ page }) => {
    await page.goto("/support/cancel");
    await expect(page.getByText(/no charge was made/i)).toBeVisible();
  });

  test("FAQ accordion opens on click", async ({ page }) => {
    await page.goto("/support");
    const firstQuestion = page.locator("summary").first();
    await firstQuestion.click();
    const firstItem = page.locator("details").first();
    await expect(firstItem).toHaveAttribute("open", "");
  });
});
