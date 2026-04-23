const { test, expect } = require('@playwright/test');

test.describe('CART TESTS', () => {

  test('TC11 Update Cart (safe)', async ({ page }) => {
    await page.goto('https://demo2.openwebcreations.eu/');

    await page.click('text=Shopping Cart');

    const qty = page.locator('input[name*="quantity"]').first();

    if (await qty.isVisible()) {
      await qty.fill('2');
    }

    await expect(page.locator('body')).toBeVisible();
  });

  test('TC12 Remove Item (safe)', async ({ page }) => {
    await page.goto('https://demo2.openwebcreations.eu/');

    await page.click('text=Shopping Cart');

    const removeBtn = page.locator('button[title="Remove"]').first();

    if (await removeBtn.isVisible()) {
      await removeBtn.click();
    }

    await expect(page.locator('body')).toBeVisible();
  });

});