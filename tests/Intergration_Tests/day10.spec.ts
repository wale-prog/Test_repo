import { test, expect } from "@playwright/test";

test.describe("Testing popups, new tabs and so on", async () => {
  // test.beforeEach(async ({ page }) => {
  //   await page.goto("https://testautomationpractice.blogspot.com/");
  // });

  test("Test the native dialogbox", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    page.on("dialog", async (content) => {
      expect(content.message()).toContain("alert box!");
      console.log(content.message());
      await content.accept();
    });
    await page.getByRole("button", { name: "Simple Alert" }).click();
    await page.waitForTimeout(50000)

    page.on("dialog", async (content) => {
      expect(content.message()).toContain("alert box!");
      console.log(content.message());
      await content.dismiss();
    });

    await page.getByRole("button", { name: "Confirmation Alert" }).click();
  });

  test('Testing Iframe', async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/');
    await page.getByRole('listitem').filter({ hasText: /^Frames$/ }).click();
    await page.getByRole('link', { name: 'Frames', exact: true }).click();

    await page.getByRole('link', { name: 'iFrame' }).click();

    const frame = page.frameLocator('#mce_0_ifr');

    const closeBtn = page.locator("div[aria-label='Close'] svg");
    await expect(closeBtn).toBeVisible();
    await closeBtn.click();

    const pageText = frame.locator('body p');
    await expect(pageText).toContainText('Your content goes here.');


  })

  test('Testing new tab', async({page, context}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')

    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.getByRole('link', { name: 'PlaywrightPractice' }).click({modifiers: ['Control']})
    ]);

    await newPage.bringToFront();
    await newPage.getByRole('textbox', { name: 'Username:' }).fill('This is a test')
    await newPage.waitForTimeout(5000)
    await newPage.locator('#role-locators').getByRole('link', { name: 'Product' }).click();
    await newPage.waitForTimeout(5000)
    await newPage.close();
    await page.waitForTimeout(5000);
    await page.close();
  });

  test('Multiple pages', async({page, context}) => {
    await page.goto('https://claude.ai');
    await page.waitForTimeout(5000)

    const pagePromise = context.waitForEvent('page')
    await page.getByTestId('login-with-google').click()
    const popUp = await pagePromise;
    await popUp.bringToFront();
    await popUp.getByRole('textbox', { name: 'Email or phone' }).fill('bumpyplanks@gmail.com')
    await popUp.getByRole('button', { name: 'Next' }).click();
    await popUp.waitForTimeout(5000)
  })
});

test.describe("Testing file upload and downloads", () => {

  test.beforeEach(async({page}) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
  });

  test('Validate single file upload', async({page}) => {
    await page.locator('#singleFileInput').scrollIntoViewIfNeeded();
    await page.locator('#singleFileInput').setInputFiles('resources/Image_1.png');
    await page.waitForTimeout(5000)
    // await expect(page.locator('#singleFileInput')).toHaveText('Image_1.png')
  });
  
  test('Validate multiple file upload', async({ page }) => {
    await page.locator('#singleFileInput').scrollIntoViewIfNeeded();
    await page.locator('#multipleFileInput').setInputFiles(['resources/Image_2.png', 'resources/Image_1.png'])
    await page.waitForTimeout(5000)
  });

  test('Upload using hidden trigger', async( {page} ) => {
    await page.locator('#singleFileInput').scrollIntoViewIfNeeded();
    const [chooser] = await Promise.all([
      page.waitForEvent('filechooser'),
       await page.locator('#singleFileInput').click()
    ]);

    await chooser.setFiles('resources/Image_2.png')
  });

  test.only('Download tests', async({ page }) => {
    await page.goto('https://rahulshettyacademy.com/upload-download-test/')
    await expect(page).toHaveScreenshot('landingPage.png')
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.getByRole('button', { name: 'Download' }).click()
    ]);

    // await page.screenshot({path: 'resources/screenshot1.png', fullPage: true})
    await page.getByRole('button', { name: 'Download' }).screenshot({path: 'resources/download_btn.png'})

    await download.saveAs('resources/' + download.suggestedFilename())
  });

  // test('Validate the ')
})