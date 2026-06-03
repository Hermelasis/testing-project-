const { expect } = require('../fixtures/baseTest');
const { AuthPage } = require('../../pages/AuthPage');

function uniqueEmail(prefix = 'qa.flow') {
  return `${prefix}.${Date.now()}.${Math.floor(Math.random() * 100000)}@mailinator.com`;
}

async function registerUser(page, overrides = {}) {
  const auth = new AuthPage(page);
  const email = overrides.email || uniqueEmail('register');
  const password = overrides.password || 'Password123!';

  await auth.openRegister();
  await auth.register(
    {
      firstName: overrides.firstName || 'Auto',
      lastName: overrides.lastName || 'User',
      email,
      phone: overrides.phone || '0123456789',
      password,
      confirmPassword: overrides.confirmPassword || password,
    },
    { agreeToPolicy: overrides.agreeToPolicy ?? true }
  );

  await page.waitForURL(/route=account\/success/, {
    timeout: 15_000,
    waitUntil: 'domcontentloaded',
  });
  await page.waitForLoadState('domcontentloaded');
  await expect(page.getByText('Your Account Has Been Created!')).toBeVisible();

  return { auth, email, password };
}

async function loginUser(page, email, password) {
  const auth = new AuthPage(page);
  await auth.openLogin();
  await auth.login(email, password);
  return auth;
}

async function registerThenLogout(page, overrides = {}) {
  const { auth, email, password } = await registerUser(page, overrides);
  await page.waitForLoadState('networkidle');
  await page.getByRole('button', { name: 'Continue' }).click();
  await auth.logout();
  return { auth, email, password };
}

module.exports = {
  uniqueEmail,
  registerUser,
  loginUser,
  registerThenLogout,
};
