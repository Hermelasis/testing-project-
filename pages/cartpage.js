class CartPage {
  constructor(page) {
    this.page = page;
    this.addToCartBtn = page.locator('text=Add to Cart');
    this.success = page.locator('.alert-success');
  }

  async addToCart() {
    await this.addToCartBtn.first().click();
  }
}

module.exports = { CartPage };