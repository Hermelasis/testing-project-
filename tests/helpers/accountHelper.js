const { AuthPage } = require('../../pages/AuthPage');
const { uniqueEmail } = require('./testData');

async function registerAndLogin(page, overrides = {}) {
  const auth = new AuthPage(page);
  const email = overrides.email || uniqueEmail('ecom');
  const password = overrides.password || 'Password123!';

  await auth.openRegister();
  await auth.register({
    firstName: overrides.firstName || 'QA',
    lastName: overrides.lastName || 'User',
    email,
    phone: overrides.phone || '0123456789',
    password,
    confirmPassword: password,
  });

  return { email, password };
}

module.exports = {
  registerAndLogin,
};
