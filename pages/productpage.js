class ProductPage {
  constructor(page) {
    this.page = page;
    this.searchBox = page.locator('input[name="search"]');
  }

  async search(product) {
    await this.searchBox.fill(product);
    await this.searchBox.press('Enter');
  }
}

module.exports = { ProductPage };