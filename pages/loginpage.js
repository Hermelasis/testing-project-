const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
    this.myAccountMenu = page.locator('a[title="My Account"]');
    this.loginLink = page.getByRole('link', { name: 'Login' });
    this.email = page.locator('#input-email');
    this.password = page.locator('#input-password');
    this.loginBtn = page.locator('input[value="Login"]');
    this.error = page.locator('.alert-danger');
  }

  async open() {
    await this.page.goto('/index.php?route=account/login', {
      waitUntil: 'domcontentloaded',
    });
    await expect(this.email).toBeVisible();
  }

  async openFromHome() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await this.myAccountMenu.click();
    await this.loginLink.click();
    await expect(this.page).toHaveURL(/route=account\/login/);
  }

  async login(email, pass) {
    await this.email.fill(email);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }
}

module.exports = { LoginPage };