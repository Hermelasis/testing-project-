const { test, expect } = require('./fixtures/baseTest');
const { HomePage } = require('../pages/HomePage');
const { NavigationPage } = require('../pages/NavigationPage');
const { SearchPage } = require('../pages/SearchPage');

test.describe('NAVIGATION AND SEARCH SUITE', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });
  });

  test.describe('Smoke @smoke', () => {
    test('home page and menu render correctly', async ({ page }) => {
      const home = new HomePage(page);
      await home.expectLoaded();
      await expect(home.header.menu).toBeVisible();
      await expect(home.header.logo).toBeVisible();
    });
  });

  test.describe('Regression @regression', () => {
    test('menu navigation opens category page', async ({ page }) => {
      const navigation = new NavigationPage(page);
      await navigation.openCategoryByName('Phones & PDAs');

      await expect(page).toHaveURL(/route=product\/category/);
      await expect(navigation.contentTitle).toBeVisible();
    });

    test('valid search returns product results', async ({ page }) => {
      const search = new SearchPage(page);
      await search.searchFromHeader('iPhone');
      await expect(search.productResults.first()).toBeVisible();
    });

    test('invalid search returns no-result message', async ({ page }) => {
      const search = new SearchPage(page);
      await search.searchFromHeader('invalid-product-not-found-123456');
      await expect(search.noResultsText).toBeVisible();
      await expect(page).toHaveURL(/route=product\/search/);
    });

    test('empty search remains functional without crash', async ({ page }) => {
      const search = new SearchPage(page);
      await search.searchFromHeader('');
      await expect(search.resultsContainer).toBeVisible();
      await expect(page).toHaveURL(/route=product\/search/);
    });
  });
});
