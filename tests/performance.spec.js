const { test, expect } = require('./fixtures/baseTest');
const { HomePage } = require('../pages/HomePage');
const { assertNoBlankPage, measureDomContentLoaded } = require('./support/qa');

test.describe('PERFORMANCE AND UI SUITE', () => {
  test.describe('Smoke @smoke', () => {
    test('home page load performance within threshold', async ({ page }) => {
      const loadMs = await measureDomContentLoaded(page, '/');
      expect(loadMs).toBeLessThan(8000);
    });
  });

  test.describe('Regression @regression', () => {
    test('critical routes are not blank', async ({ page }) => {
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await assertNoBlankPage(page);

      await page.goto('/index.php?route=account/login', { waitUntil: 'domcontentloaded' });
      await assertNoBlankPage(page);

      await page.goto('/index.php?route=product/search', { waitUntil: 'domcontentloaded' });
      await assertNoBlankPage(page);
    });

    test('homepage UI widgets remain responsive and visible', async ({ page }) => {
      const home = new HomePage(page);
      await home.open();
      await home.expectLoaded();
      await expect(home.featuredProducts.first()).toBeVisible();
      await expect(home.header.menu).toBeVisible();
      await expect(home.header.searchInput).toBeEditable();
    });

    test('broken image detection on key pages', async ({ page }) => {
      const home = new HomePage(page);
      await home.open();
      await home.expectNoBrokenImages(0);

      await page.getByRole('link', { name: 'Phones & PDAs' }).first().click();
      await home.expectNoBrokenImages(0);
    });
  });
});
