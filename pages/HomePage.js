const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { HeaderComponent } = require('./components/HeaderComponent');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.featuredProducts = page.locator('#content .product-layout');
    this.firstProductLink = page.locator('#content .product-layout h4 a').first();
  }

  async open() {
    await this.goto('/');
    await this.expectNoBlankPage();
  }

  async expectLoaded() {
    await this.header.expectHeaderReady();
    await expect(this.featuredProducts.first()).toBeVisible();
  }

  async openFirstFeaturedProduct() {
    await this.firstProductLink.click();
  }
}

module.exports = { HomePage };
