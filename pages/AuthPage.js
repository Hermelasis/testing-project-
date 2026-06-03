const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');
const { HeaderComponent } = require('./components/HeaderComponent');

class AuthPage extends BasePage {
  constructor(page) {
    super(page);
    this.header = new HeaderComponent(page);

    this.registerFirstName = page.locator('#input-firstname');
    this.registerLastName = page.locator('#input-lastname');
    this.registerEmail = page.locator('#input-email');
    this.registerTelephone = page.locator('#input-telephone');
    this.registerPassword = page.locator('#input-password');
    this.registerConfirm = page.locator('#input-confirm');
    this.privacyPolicyCheckbox = page.locator('input[name="agree"]');
    this.registerContinueButton = page.locator('input[value="Continue"], button:has-text("Continue")').first();

    this.loginEmail = page.locator('#input-email');
    this.loginPassword = page.locator('#input-password');
    this.loginButton = page.locator('input[value="Login"], button:has-text("Login")').first();

    this.alertDanger = page.locator('.alert-danger');
    this.successHeading = page.getByRole('heading', { name: 'Your Account Has Been Created!' });
    this.accountHeading = page.getByRole('heading', { name: 'My Account' });
    this.logoutHeading = page.getByRole('heading', { name: 'Account Logout' });
  }

  async openLogin() {
    await this.goto('/index.php?route=account/login');
    await this.expectUrlContains('route=account/login');
  }

  async openRegister() {
    await this.goto('/index.php?route=account/register');
    await this.expectUrlContains('route=account/register');
  }

  async login(email, password) {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginButton.click();
  }

  async register(account, options = { agreeToPolicy: true }) {
    await this.registerFirstName.fill(account.firstName || 'QA');
    await this.registerLastName.fill(account.lastName || 'Automation');
    await this.registerEmail.fill(account.email || '');
    await this.registerTelephone.fill(account.phone || '0123456789');
    await this.registerPassword.fill(account.password || 'Password123!');
    await this.registerConfirm.fill(account.confirmPassword || account.password || 'Password123!');

    if (options.agreeToPolicy) {
      await this.privacyPolicyCheckbox.check();
    }

    await this.registerContinueButton.click();
  }

  async logout() {
    await this.goto('/index.php?route=account/logout');
  }

  async expectLoggedIn() {
    await expect(this.accountHeading).toBeVisible();
    await this.expectUrlContains('route=account/account');
  }

  async expectLoginError() {
    await expect(this.alertDanger).toBeVisible();
  }
}

module.exports = { AuthPage };
