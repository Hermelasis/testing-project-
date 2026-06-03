# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: security.spec.js >> SECURITY SUITE >> Smoke @smoke >> unauthorized account route redirects to login
- Location: tests\security.spec.js:8:5

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: page.goto: net::ERR_NETWORK_IO_SUSPENDED at https://demo2.openwebcreations.eu/index.php?route=account/account
Call log:
  - navigating to "https://demo2.openwebcreations.eu/index.php?route=account/account", waiting until "domcontentloaded"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e6]:
    - heading "Your connection was interrupted" [level=1] [ref=e7]
    - paragraph [ref=e8]: Your computer went to sleep.
    - generic [ref=e9]: ERR_NETWORK_IO_SUSPENDED
  - button "Reload" [ref=e12] [cursor=pointer]
```

# Test source

```ts
  1  | const { test, expect } = require('./fixtures/baseTest');
  2  | const { AuthPage } = require('../pages/AuthPage');
  3  | const { SearchPage } = require('../pages/SearchPage');
  4  | const { sqlPayloads, xssPayloads } = require('./helpers/payloads');
  5  | 
  6  | test.describe('SECURITY SUITE', () => {
  7  |   test.describe('Smoke @smoke', () => {
  8  |     test('unauthorized account route redirects to login', async ({ page }) => {
> 9  |       await page.goto('/index.php?route=account/account', { waitUntil: 'domcontentloaded' });
     |                  ^ Error: page.goto: net::ERR_NETWORK_IO_SUSPENDED at https://demo2.openwebcreations.eu/index.php?route=account/account
  10 |       await expect(page).toHaveURL(/route=account\/login/);
  11 |     });
  12 |   });
  13 | 
  14 |   test.describe('Regression @regression', () => {
  15 |     test('SQL injection login payload is rejected', async ({ page }) => {
  16 |       const auth = new AuthPage(page);
  17 |       await auth.openLogin();
  18 |       await auth.login(sqlPayloads[0], sqlPayloads[1]);
  19 |       await auth.expectLoginError();
  20 |     });
  21 | 
  22 |     test('XSS payload in search does not execute', async ({ page }) => {
  23 |       const search = new SearchPage(page);
  24 |       await search.goto('/');
  25 |       await search.searchFromHeader(xssPayloads[1]);
  26 |       await expect(search.resultsContainer).toBeVisible();
  27 |     });
  28 | 
  29 |     test('session protection blocks protected account access', async ({ page }) => {
  30 |       await page.goto('/index.php?route=account/account', { waitUntil: 'domcontentloaded' });
  31 |       await expect(page).toHaveURL(/route=account\/login/);
  32 |     });
  33 | 
  34 |     test('restricted admin route does not grant storefront access', async ({ page }) => {
  35 |       await page.goto('/admin', { waitUntil: 'domcontentloaded' });
  36 |       await expect(page).toHaveURL(/\/admin/);
  37 |       await expect(page.locator('input[name="username"]')).toBeVisible();
  38 |       await expect(page.locator('input[name="password"]')).toBeVisible();
  39 |     });
  40 |   });
  41 | });
  42 | 
```