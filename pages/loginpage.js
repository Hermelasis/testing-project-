class LoginPage {
  constructor(page) {
    this.page = page;
    this.myAccount = page.locator('text=My Account');
    this.loginLink = page.locator('text=Login');
    this.email = page.locator('#input-email');
    this.password = page.locator('#input-password');
    this.loginBtn = page.locator('input[value="Login"]');
    this.error = page.locator('.alert-danger');
  }

  async open() {
    await this.page.goto('https://demo2.openwebcreations.eu/');
    await this.myAccount.click();
    await this.loginLink.click();
  }

  async login(email, pass) {
    await this.email.fill(email);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }
}

module.exports = { LoginPage };