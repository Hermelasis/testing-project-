const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
    this.quantityInput = page.locator('input[name*="quantity"]');
    this.updateBtn = page.locator('button[data-original-title="Update"]').first();
    this.removeBtn = page.locator('button[data-original-title="Remove"]').first();
    this.emptyCart = page.getByText('Your shopping cart is empty!');
    this.success = page.locator('.alert-success');
  }

  async open() {
    await this.page.goto('/index.php?route=checkout/cart', {
      waitUntil: 'domcontentloaded',
    });
    await expect(this.page).toHaveURL(/route=checkout\/cart/);
  }

  async updateQuantity(value) {
    await expect(this.quantityInput.first()).toBeVisible();
    await this.quantityInput.first().fill(value);
    await this.updateBtn.click();
  }

  async removeFirstItem() {
    await expect(this.removeBtn).toBeVisible();
    await this.removeBtn.click();
  }
}

module.exports = { CartPage };