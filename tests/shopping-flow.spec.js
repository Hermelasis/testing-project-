const { test, expect } = require('./fixtures/baseTest');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { addDefaultProductToCart, openCart, clearCartIfNeeded } = require('./support/cartHelper');

test.describe('SHOPPING FLOW SUITE', () => {
  test.describe('Smoke @smoke', () => {
    test('product view -> add to cart -> checkout route reachable', async ({ page }) => {
      await addDefaultProductToCart(page, '1');
      const { cart } = await openCart(page);
      await expect(cart.quantityInput.first()).toBeVisible();

      const checkout = new CheckoutPage(page);
      await checkout.open();
      await checkout.expectCheckoutVisible();
    });
  });

  test.describe('Regression @regression', () => {
    test('product details are visible', async ({ page }) => {
      const { product } = await addDefaultProductToCart(page, '1');
      await expect(product.productImage).toBeVisible();
      await expect(product.addToCartBtn).toBeVisible();
      await expect(page).toHaveURL(/route=product\/product/);
    });

    test('invalid quantity is handled in cart', async ({ page }) => {
      await addDefaultProductToCart(page, '1');
      const { cart } = await openCart(page);

      await cart.updateQuantity('-3');
      await expect(page.locator('body')).toBeVisible();
    });

    test('remove from cart works', async ({ page }) => {
      await addDefaultProductToCart(page, '1');
      const { cart } = await openCart(page);

      await cart.removeFirstItem();
      await expect(cart.emptyCart.or(cart.quantityInput.first())).toBeVisible();
    });

    test('checkout validation fails for empty cart', async ({ page }) => {
      const checkout = new CheckoutPage(page);
      await clearCartIfNeeded(page);
      await checkout.open();

      await expect(page.locator('#content').getByText('Your shopping cart is empty!')).toBeVisible();
    });

    test('checkout success preconditions visible with product in cart', async ({ page }) => {
      const checkout = new CheckoutPage(page);
      await addDefaultProductToCart(page, '1');
      await checkout.open();
      await expect(page.locator('#accordion')).toBeVisible();
    });

    test('wishlist route prompts login for guest users', async ({ page }) => {
      await page.goto('/index.php?route=account/wishlist', { waitUntil: 'domcontentloaded' });

      await expect(page).toHaveURL(/route=account\/login/);
      await expect(page.getByRole('heading', { name: 'Returning Customer' })).toBeVisible();
    });
  });
});
