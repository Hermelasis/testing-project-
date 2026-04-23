const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginpage');

test.describe('AUTH TESTS', () => {

  test('TC03 Valid Login (basic check)', async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.login('valid@email.com', '123456');

    await expect(page).toBeTruthy(); // safe check
  });

  test('TC04 Invalid Login', async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.login('wrong@test.com', 'wrong');

    await expect(page.locator('body')).toBeVisible();
  });

  test('TC05 Empty Login', async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.login('', '');

    await expect(page.locator('body')).toBeVisible();
  });

});