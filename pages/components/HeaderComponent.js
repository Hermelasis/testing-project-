const { expect } = require('@playwright/test');

class HeaderComponent {
  constructor(page) {
    this.page = page;
    this.logo = page.locator('#logo img');
    this.searchInput = page.locator('input[name="search"]');
    this.searchButton = page.locator('button.btn.btn-default.btn-lg');
    this.menu = page.locator('#menu');
    this.myAccountToggle = page.locator('a[title="My Account"]');
    this.shoppingCartLink = page.getByRole('link', { name: 'Shopping Cart' });
    this.checkoutLink = page.getByRole('link', { name: 'Checkout' });
  }

  async expectHeaderReady() {
    await expect(this.logo).toBeVisible();
    await expect(this.searchInput).toBeVisible();
    await expect(this.menu).toBeVisible();
  }

  async searchFor(text) {
    await this.searchInput.fill(text);
    await this.searchButton.click();
  }

  async openMyAccountMenu() {
    await this.myAccountToggle.click();
  }
}

module.exports = { HeaderComponent };
