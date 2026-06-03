const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class AccountPage extends BasePage {
  constructor(page) {
    super(page);
    this.accountContent = page.locator('#content');

    this.editAccountLink = page.getByRole('link', { name: 'Edit your account information' });
    this.passwordLink = page.getByRole('link', { name: 'Change your password' });

    this.firstNameInput = page.locator('#input-firstname');
    this.lastNameInput = page.locator('#input-lastname');
    this.phoneInput = page.locator('#input-telephone');
    this.continueButton = page.locator('input[value="Continue"]');

    this.newPasswordInput = page.locator('#input-password');
    this.confirmPasswordInput = page.locator('#input-confirm');

    this.successAlert = page.locator('.alert-success');
    this.warningAlert = page.locator('.alert-danger, .text-danger');
  }

  async open() {
    await this.goto('/index.php?route=account/account');
  }

  async expectLoaded() {
    await expect(this.accountContent).toBeVisible();
    await this.expectUrlContains('route=account/account');
  }

  async editProfile({ firstName, lastName, phone }) {
    await this.editAccountLink.click();
    await expect(this.firstNameInput).toBeVisible();

    if (firstName !== undefined) await this.firstNameInput.fill(firstName);
    if (lastName !== undefined) await this.lastNameInput.fill(lastName);
    if (phone !== undefined) await this.phoneInput.fill(phone);

    await this.continueButton.click();
  }

  async changePassword(password, confirmPassword) {
    await this.passwordLink.click();
    await expect(this.newPasswordInput).toBeVisible();
    await this.newPasswordInput.fill(password);
    await this.confirmPasswordInput.fill(confirmPassword);
    await this.continueButton.click();
  }
}

module.exports = { AccountPage };
