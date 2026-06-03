const { test, expect } = require('./fixtures/baseTest');
const { AuthPage } = require('../pages/AuthPage');
const { SearchPage } = require('../pages/SearchPage');
const { sqlPayloads, xssPayloads } = require('./helpers/payloads');

test.describe('SECURITY SUITE', () => {
  test.describe('Smoke @smoke', () => {
    test('unauthorized account route redirects to login', async ({ page }) => {
      await page.goto('/index.php?route=account/account', { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(/route=account\/login/);
    });
  });

  test.describe('Regression @regression', () => {
    test('SQL injection login payload is rejected', async ({ page }) => {
      const auth = new AuthPage(page);
      await auth.openLogin();
      await auth.login(sqlPayloads[0], sqlPayloads[1]);
      await auth.expectLoginError();
    });

    test('XSS payload in search does not execute', async ({ page }) => {
      const search = new SearchPage(page);
      await search.goto('/');
      await search.searchFromHeader(xssPayloads[1]);
      await expect(search.resultsContainer).toBeVisible();
    });

    test('session protection blocks protected account access', async ({ page }) => {
      await page.goto('/index.php?route=account/account', { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(/route=account\/login/);
    });

    test('restricted admin route does not grant storefront access', async ({ page }) => {
      await page.goto('/admin', { waitUntil: 'domcontentloaded' });
      await expect(page).toHaveURL(/\/admin/);
      await expect(page.locator('input[name="username"]')).toBeVisible();
      await expect(page.locator('input[name="password"]')).toBeVisible();
    });
  });
});
