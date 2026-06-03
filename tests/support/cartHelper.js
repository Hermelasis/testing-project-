const { expect } = require('../fixtures/baseTest');
const { ProductPage } = require('../../pages/productpage');
const { CartPage } = require('../../pages/cartpage');

async function addDefaultProductToCart(page, quantity = '1') {
  const product = new ProductPage(page);
  await product.openCategory('Phones & PDAs');
  await product.openFirstProduct();
  await product.addToCart(quantity);
  await expect(product.successAlert).toBeVisible();
  return { product };
}

async function openCart(page) {
  const cart = new CartPage(page);
  await cart.open();
  await expect(cart.quantityInput.first().or(cart.emptyCart)).toBeVisible();
  return { cart };
}

async function clearCartIfNeeded(page) {
  await page.goto('/index.php?route=checkout/cart', { waitUntil: 'domcontentloaded' });
  const removeButtons = page.locator('button[data-original-title="Remove"]');
  while (await removeButtons.count()) {
    await removeButtons.first().click();
  }
}

module.exports = {
  addDefaultProductToCart,
  openCart,
  clearCartIfNeeded,
};
