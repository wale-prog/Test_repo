import { test, expect } from "@playwright/test";

test.describe("Navigation flow", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("");
  });

  test('Testing out the typing functionalities', async({page}) => {
    const searchIcon = page.getByRole('button', { name: 'Search (Control+k)' })
    expect(searchIcon).toHaveAttribute("aria-label", /search/i);
    expect(searchIcon).toHaveClass('DocSearch DocSearch-Button')
    await searchIcon.click();
    await page.getByRole('searchbox', { name: 'Search' }).pressSequentially('playwright', {delay: 70})
    await page.getByRole('searchbox', { name: 'Search' }).press('Control+A')
    // await page.getByRole('searchbox', { name: 'Search' }).uncheck();
    
    await expect.soft(page.getByRole('searchbox', { name: 'Search' }), 'The element is not found').toBeChecked({timeout: 15000})
   
    await page.waitForTimeout(5000)
  })

  test("Validate navigation to base url", async ({ page }) => {
    await expect(page).toHaveURL(/playwright/);

    await page.getByRole('button', { name: 'Node.js' }).hover();
    await page.waitForTimeout(5000);
    await page.getByRole("link", { name: "Docs" }).click({modifiers: ['Control', 'Alt']});
    await page.getByRole("link", { name: "Docs" }).click({force: true});
    await page.waitForTimeout(5000);

    page.on('response', req => console.log(req.allHeaders()))

    await expect(page).toHaveURL(/intro/);
    await page.goBack()
    await expect(page).toHaveURL(/playwright/);
    await page.waitForTimeout(5000);
  });
});
