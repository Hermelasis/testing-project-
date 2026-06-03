const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { HeaderComponent } = require('./components/HeaderComponent');

class SearchPage extends BasePage {
  constructor(page) {
    super(page);
    this.header = new HeaderComponent(page);
    this.resultsContainer = page.locator('#content');
    this.productResults = page.locator('.product-layout');
    this.noResultsText = page.getByText('There is no product that matches the search criteria.');
    this.searchCriteriaInput = page.locator('#input-search');
    this.searchButton = page.locator('#button-search');
  }

  async searchFromHeader(term) {
    await this.header.searchFor(term);
    await expect(this.resultsContainer).toBeVisible();
  }

  async searchFromSearchPage(term) {
    await this.goto('/index.php?route=product/search');
    await this.searchCriteriaInput.fill(term);
    await this.searchButton.click();
  }
}

module.exports = { SearchPage };
