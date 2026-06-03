const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class NavigationPage extends BasePage {
  constructor(page) {
    super(page);
    this.categoryMenuLinks = page.locator('#menu a');
    this.contentTitle = page.locator('#content h1, #content h2').first();
  }

  async openHome() {
    await this.goto('/');
  }

  async openCategoryByName(name) {
    await this.page.getByRole('link', { name }).first().click();
    await expect(this.contentTitle).toBeVisible();
  }

  async collectBrokenLinks(maxLinks = 30) {
    const links = await this.categoryMenuLinks.evaluateAll((nodes, limit) => {
      return nodes
        .map((node) => node.href)
        .filter(Boolean)
        .slice(0, limit);
    }, maxLinks);

    const broken = [];
    for (const href of links) {
      const response = await this.page.request.get(href);
      if (response.status() >= 400) broken.push({ href, status: response.status() });
    }

    return broken;
  }
}

module.exports = { NavigationPage };
