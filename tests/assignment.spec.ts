import { test, expect, type Locator } from '@playwright/test'
//  () => {}
// function add () {}
test.describe('Login scenario', () => {
    let loginBtn: Locator, usernameField: Locator, passwordField: Locator;

    test.beforeEach(async({page}) => {
        await page.goto('https://www.saucedemo.com/');
        loginBtn = page.locator('[data-test="login-button"]');
        usernameField = page.locator('[data-test="username"]');
        passwordField = page.locator('[data-test="password"]')
    });

    test.afterEach(async({page}) => {
        await page.close();
    });

    test('Validate user is able to launch the website', async({page}) => {
        await expect(page).toHaveURL('https://www.saucedemo.com')
        await expect(page).toHaveTitle('Swag Lab')
        
    })

    test('Validate user is unable to login with empty username and password fields', async( {page} ) => {
        await loginBtn.click();
        const error = page.locator('[data-test="error"]')
        await expect(error).toBeVisible();
    });

    test('Validate user is unable to login with incorrect password', async({page}) => {
        await usernameField.fill("standard_user");
        await passwordField.fill("fykgjhfjhf")
        await loginBtn.click();
    });

    test('Validate that user is able to login with correct credentials', async({page}) => {
        await usernameField.fill("standard_user");
        await passwordField.fill("secret_sauce")
        await loginBtn.click();
    })
});

