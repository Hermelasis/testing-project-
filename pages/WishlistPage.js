const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class WishlistPage extends BasePage {
  constructor(page) {
    super(page);
    this.addToWishlistButton = page.locator('button[data-original-title="Add to Wish List"]').first();
    this.successAlert = page.locator('.alert-success');
    this.removeButton = page.locator('a[data-original-title="Remove"]').first();
    this.emptyText = page.getByText('Your wish list is empty.');
    this.wishlistRows = page.locator('.table-responsive tbody tr');
  }

  async addFirstVisibleProductToWishlist() {
    await expect(this.addToWishlistButton).toBeVisible();
    await this.addToWishlistButton.click();
  }

  async openWishlist() {
    await this.goto('/index.php?route=account/wishlist');
  }
}

module.exports = { WishlistPage };
