const { test, expect } = require('./fixtures/baseTest');
const { HomePage } = require('../pages/HomePage');
const { SearchPage } = require('../pages/SearchPage');
const { ProductPage } = require('../pages/productpage');
const { CartPage } = require('../pages/cartpage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { assertNoBlankPage } = require('./support/qa');

test.describe('INTEGRATION TESTS', () => {
  test('guest shopping journey stays stable from search to checkout', async ({ page }) => {
    // End-to-end flow across the main storefront surfaces.
    const home = new HomePage(page);
    const search = new SearchPage(page);
    const product = new ProductPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await home.open();
    await home.expectLoaded();

    await search.searchFromHeader('iPhone');
    await expect(search.productResults.first()).toBeVisible();
    await expect(page).toHaveURL(/route=product\/search/);

    await page.locator('.product-layout h4 a').first().click();
    await expect(product.productImage).toBeVisible();
    await expect(product.addToCartBtn).toBeVisible();
    await expect(page.locator('#content h1').first()).toBeVisible();

    await product.addToCart('1');
    await expect(product.successAlert).toBeVisible();

    await cart.open();
    await expect(cart.quantityInput.first()).toBeVisible();

    await checkout.open();
    await checkout.expectCheckoutVisible();
    await assertNoBlankPage(page);
  });

  test('invalid search does not break the storefront flow', async ({ page }) => {
    const home = new HomePage(page);
    const search = new SearchPage(page);
    const checkout = new CheckoutPage(page);

    await home.open();
    await search.searchFromHeader('invalid-product-not-found-123456');

    await expect(search.noResultsText).toBeVisible();
    await expect(page).toHaveURL(/route=product\/search/);

    await checkout.open();
    await expect(page.locator('#content').getByText('Your shopping cart is empty!')).toBeVisible();
  });
});
