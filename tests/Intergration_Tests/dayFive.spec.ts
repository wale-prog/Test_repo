import { test, expect } from "@playwright/test";

test.describe("Navigation flow", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("");
  });

  test("Validate navigation to base url", async ({ page }) => {
    await expect(page).toHaveURL(/playwright/);
    await page.getByRole("link", { name: "Docs" }).click();

    page.on('response', req => console.log(req.allHeaders()))

    await expect(page).toHaveURL(/intro/);
    await page.goBack()
    await expect(page).toHaveURL(/playwright/);
    await page.waitForTimeout(5000);
  });
});
