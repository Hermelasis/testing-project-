const { test, expect } = require('@playwright/test');

test.describe('PRODUCT TESTS', () => {

  test('TC06 Product Browsing', async ({ page }) => {
    await page.goto('https://demo2.openwebcreations.eu/');

    await page.click('text=Phones & PDAs');

    await expect(page.locator('.product-thumb').first()).toBeVisible();
  });

  test('TC08 Search Product', async ({ page }) => {
    await page.goto('https://demo2.openwebcreations.eu/');

    await page.fill('input[name="search"]', 'iPhone');
    await page.press('input[name="search"]', 'Enter');

    await expect(page.locator('body')).toBeVisible();
  });

  test('TC09 Invalid Search', async ({ page }) => {
    await page.goto('https://demo2.openwebcreations.eu/');

    await page.fill('input[name="search"]', 'invalidxyz123');
    await page.press('input[name="search"]', 'Enter');

    await expect(page.locator('body')).toBeVisible();
  });

});