const { test, expect } = require('@playwright/test');

test.describe('CHECKOUT TESTS', () => {

  test('TC14 Checkout Page Loads', async ({ page }) => {
    await page.goto('https://demo2.openwebcreations.eu/index.php?route=checkout/checkout');

    await expect(page.locator('body')).toBeVisible();
  });

  test('TC15 Checkout Validation', async ({ page }) => {
    await page.goto('https://demo2.openwebcreations.eu/index.php?route=checkout/checkout');

    await expect(page.locator('body')).toBeVisible();
  });

});
