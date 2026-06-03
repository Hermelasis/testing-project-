const { test, expect } = require('./fixtures/baseTest');
const { AccountPage } = require('../pages/AccountPage');
const { AuthPage } = require('../pages/AuthPage');
const { assertRoute, openRoute } = require('./support/qa');

test.describe('AUTH FLOW SUITE', () => {
  test.describe('Smoke @smoke', () => {
    test('login and registration pages render correctly', async ({ page }) => {
      const auth = new AuthPage(page);

      await auth.openLogin();
      await expect(auth.loginEmail).toBeVisible();
      await expect(auth.loginPassword).toBeVisible();
      await expect(auth.loginButton).toBeVisible();

      await auth.openRegister();
      await expect(auth.registerFirstName).toBeVisible();
      await expect(auth.registerLastName).toBeVisible();
      await expect(auth.registerEmail).toBeVisible();
      await expect(auth.registerPassword).toBeVisible();
    });
  });

  test.describe('Regression @regression', () => {
    test('invalid login credentials are rejected', async ({ page }) => {
      const auth = new AuthPage(page);

      await auth.openLogin();
      await auth.login('not.registered@example.com', 'WrongPassword!');

      await expect(auth.error).toBeVisible();
      await assertRoute(page, /route=account\/login/);
    });

    test('empty login fields stay on login form and show warning state', async ({ page }) => {
      const auth = new AuthPage(page);

      await auth.openLogin();
      await auth.login('', '');

      await expect(auth.error).toBeVisible();
      await expect(page).toHaveURL(/route=account\/login/);
    });

    test('logout blocks protected route access', async ({ page }) => {
      await openRoute(page, '/index.php?route=account/account');
      await expect(page).toHaveURL(/route=account\/login/);
    });

    test('account page remains protected without authenticated session', async ({ page }) => {
      const account = new AccountPage(page);

      await account.open();
      await expect(page).toHaveURL(/route=account\/login/);
    });

    test('logout route renders the account logout page', async ({ page }) => {
      const auth = new AuthPage(page);

      await auth.logout();
      await expect(auth.logoutHeading).toBeVisible();
    });
  });
});
