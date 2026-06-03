const { expect } = require('@playwright/test');

class ProductPage {
  constructor(page) {
    this.page = page;
    this.searchBox = page.locator('input[name="search"]');
    this.searchButton = page.locator('button.btn.btn-default.btn-lg');
    this.productCards = page.locator('.product-layout');
    this.productImage = page.locator('#content img').first();
    this.quantityInput = page.locator('#input-quantity');
    this.addToCartBtn = page.locator('#button-cart');
    this.successAlert = page.locator('.alert-success');
  }

  async openCategory(name = 'Phones & PDAs') {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await this.page.getByRole('link', { name }).first().click();
    await expect(this.productCards.first()).toBeVisible();
  }

  async openFirstProduct() {
    await this.page.locator('.product-layout h4 a').first().click();
    await expect(this.page.locator('#content h1')).toBeVisible();
  }

  async search(product) {
    await this.searchBox.fill(product);
    await this.searchButton.click();
  }

  async addToCart(quantity = '1') {
    await this.quantityInput.fill(quantity);
    await this.addToCartBtn.click();
  }
}

module.exports = { ProductPage };