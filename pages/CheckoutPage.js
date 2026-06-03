const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.checkoutTitle = page.getByRole('heading', { name: 'Checkout', exact: true });
    this.warningAlert = page.locator('.alert-danger');
    this.paymentAddressSection = page.locator('#collapse-payment-address, #collapse-payment-address .panel-body');
    this.confirmOrderButton = page.locator('#button-confirm, #button-payment-method');
  }

  async open() {
    await this.goto('/index.php?route=checkout/checkout');
  }

  async expectCheckoutVisible() {
    await expect(this.checkoutTitle).toBeVisible();
    await this.expectUrlContains('route=checkout/checkout');
  }
}

module.exports = { CheckoutPage };
