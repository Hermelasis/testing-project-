# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: auth-flow.spec.js >> AUTH FLOW SUITE >> Regression @regression >> empty login fields stay on login form and show warning state
- Location: tests\auth-flow.spec.js:35:5

# Error details

```
Error: toBeVisible can be only used with Locator object
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - list [ref=e5]:
      - listitem [ref=e6]:
        - link "" [ref=e7] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=information/contact
          - generic [ref=e8]: 
        - text: "123456789"
      - listitem [ref=e9]:
        - link " My Account" [ref=e10] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=account/account
          - generic [ref=e11]: 
          - text: My Account
      - listitem [ref=e13]:
        - link " Wish List (0)" [ref=e14] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=account/wishlist
          - generic [ref=e15]: 
          - text: Wish List (0)
      - listitem [ref=e16]:
        - link " Shopping Cart" [ref=e17] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=checkout/cart
          - generic [ref=e18]: 
          - text: Shopping Cart
      - listitem [ref=e19]:
        - link " Checkout" [ref=e20] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=checkout/checkout
          - generic [ref=e21]: 
          - text: Checkout
  - banner [ref=e22]:
    - generic [ref=e24]:
      - link "Open Web Creations" [ref=e27] [cursor=pointer]:
        - /url: https://demo3.openwebcreations.eu/index.php?route=common/home
        - img "Open Web Creations" [ref=e28]
      - generic [ref=e30]:
        - textbox "Search" [ref=e31]
        - button "" [ref=e33] [cursor=pointer]:
          - generic [ref=e34]: 
      - button " 0 item(s) - 0.00€" [ref=e37] [cursor=pointer]:
        - generic [ref=e38]: 
        - text: 0 item(s) - 0.00€
  - navigation [ref=e40]:
    - generic: 
    - list [ref=e42]:
      - listitem [ref=e43]:
        - link "Brands" [ref=e44] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/manufacturer
      - listitem [ref=e45]:
        - link "Desktops" [ref=e46] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=20
      - listitem [ref=e47]:
        - link "Laptops & Notebooks" [ref=e48] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=18
      - listitem [ref=e49]:
        - link "Components" [ref=e50] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=25
      - listitem [ref=e51]:
        - link "Tablets" [ref=e52] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=57
      - listitem [ref=e53]:
        - link "Software" [ref=e54] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=17
      - listitem [ref=e55]:
        - link "Phones & PDAs" [ref=e56] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=24
      - listitem [ref=e57]:
        - link "Cameras" [ref=e58] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=33
      - listitem [ref=e59]:
        - link "MP3 Players" [ref=e60] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=product/category&path=34
  - generic [ref=e61]:
    - list [ref=e62]:
      - listitem [ref=e63]:
        - link "" [ref=e64] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=common/home
          - generic [ref=e65]: 
      - listitem [ref=e66]:
        - link "Account" [ref=e67] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=account/account
      - listitem [ref=e68]:
        - link "Login" [ref=e69] [cursor=pointer]:
          - /url: https://demo3.openwebcreations.eu/index.php?route=account/login
    - generic [ref=e70]:
      - generic [ref=e71]: 
      - text: "Warning: Your account has exceeded allowed number of login attempts. Please try again in 1 hour."
    - generic [ref=e72]:
      - generic [ref=e74]:
        - generic [ref=e76]:
          - heading "New Customer" [level=2] [ref=e77]
          - paragraph [ref=e78]:
            - strong [ref=e79]: Register Account
          - paragraph [ref=e80]: By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
          - link "Continue" [ref=e81] [cursor=pointer]:
            - /url: https://demo3.openwebcreations.eu/index.php?route=account/register
        - generic [ref=e83]:
          - heading "Returning Customer" [level=2] [ref=e84]
          - paragraph [ref=e85]:
            - strong [ref=e86]: I am a returning customer
          - generic [ref=e87]:
            - generic [ref=e88]:
              - generic [ref=e89]: E-Mail Address
              - textbox "E-Mail Address" [ref=e90]
            - generic [ref=e91]:
              - generic [ref=e92]: Password
              - textbox "Password" [ref=e93]
              - link "Forgotten Password" [ref=e94] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=account/forgotten
            - button "Login" [ref=e95] [cursor=pointer]
      - complementary [ref=e96]:
        - generic [ref=e97]:
          - link "Login" [ref=e98] [cursor=pointer]:
            - /url: https://demo3.openwebcreations.eu/index.php?route=account/login
          - link "Register" [ref=e99] [cursor=pointer]:
            - /url: https://demo3.openwebcreations.eu/index.php?route=account/register
          - link "Forgotten Password" [ref=e100] [cursor=pointer]:
            - /url: https://demo3.openwebcreations.eu/index.php?route=account/forgotten
          - link "My Account" [ref=e101] [cursor=pointer]:
            - /url: https://demo3.openwebcreations.eu/index.php?route=account/account
          - link "Address Book" [ref=e102] [cursor=pointer]:
            - /url: https://demo3.openwebcreations.eu/index.php?route=account/address
          - link "Wish List" [ref=e103] [cursor=pointer]:
            - /url: https://demo3.openwebcreations.eu/index.php?route=account/wishlist
          - link "Order History" [ref=e104] [cursor=pointer]:
            - /url: https://demo3.openwebcreations.eu/index.php?route=account/order
          - link "Downloads" [ref=e105] [cursor=pointer]:
            - /url: https://demo3.openwebcreations.eu/index.php?route=account/download
          - link "Recurring payments" [ref=e106] [cursor=pointer]:
            - /url: https://demo3.openwebcreations.eu/index.php?route=account/recurring
          - link "Reward Points" [ref=e107] [cursor=pointer]:
            - /url: https://demo3.openwebcreations.eu/index.php?route=account/reward
          - link "Returns" [ref=e108] [cursor=pointer]:
            - /url: https://demo3.openwebcreations.eu/index.php?route=account/return
          - link "Transactions" [ref=e109] [cursor=pointer]:
            - /url: https://demo3.openwebcreations.eu/index.php?route=account/transaction
          - link "Newsletter" [ref=e110] [cursor=pointer]:
            - /url: https://demo3.openwebcreations.eu/index.php?route=account/newsletter
  - contentinfo [ref=e111]:
    - generic [ref=e112]:
      - generic [ref=e113]:
        - generic [ref=e114]:
          - heading "Information" [level=5] [ref=e115]
          - list [ref=e116]:
            - listitem [ref=e117]:
              - link "Demo Replace Anywhere" [ref=e118] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=information/information&information_id=12
            - listitem [ref=e119]:
              - link "About Us" [ref=e120] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=information/information&information_id=4
            - listitem [ref=e121]:
              - link "Delivery Information" [ref=e122] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=information/information&information_id=6
            - listitem [ref=e123]:
              - link "Privacy Policy" [ref=e124] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=information/information&information_id=3
            - listitem [ref=e125]:
              - link "Terms & Conditions" [ref=e126] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=information/information&information_id=5
        - generic [ref=e127]:
          - heading "Customer Service" [level=5] [ref=e128]
          - list [ref=e129]:
            - listitem [ref=e130]:
              - link "Contact Us" [ref=e131] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=information/contact
            - listitem [ref=e132]:
              - link "Returns" [ref=e133] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=account/return/add
            - listitem [ref=e134]:
              - link "Site Map" [ref=e135] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=information/sitemap
        - generic [ref=e136]:
          - heading "Extras" [level=5] [ref=e137]
          - list [ref=e138]:
            - listitem [ref=e139]:
              - link "Brands" [ref=e140] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=product/manufacturer
            - listitem [ref=e141]:
              - link "Gift Certificates" [ref=e142] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=account/voucher
            - listitem [ref=e143]:
              - link "Affiliate" [ref=e144] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=affiliate/login
            - listitem [ref=e145]:
              - link "Specials" [ref=e146] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=product/special
        - generic [ref=e147]:
          - heading "My Account" [level=5] [ref=e148]
          - list [ref=e149]:
            - listitem [ref=e150]:
              - link "My Account" [ref=e151] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=account/account
            - listitem [ref=e152]:
              - link "Order History" [ref=e153] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=account/order
            - listitem [ref=e154]:
              - link "Wish List" [ref=e155] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=account/wishlist
            - listitem [ref=e156]:
              - link "Newsletter" [ref=e157] [cursor=pointer]:
                - /url: https://demo3.openwebcreations.eu/index.php?route=account/newsletter
      - separator [ref=e158]
      - paragraph [ref=e159]:
        - text: Powered By
        - link "OpenCart" [ref=e160] [cursor=pointer]:
          - /url: http://www.opencart.com
        - text: Open Web Creations © 2026
```

# Test source

```ts
  1  | const { test, expect } = require('./fixtures/baseTest');
  2  | const { AccountPage } = require('../pages/AccountPage');
  3  | const { AuthPage } = require('../pages/AuthPage');
  4  | const { assertRoute, openRoute } = require('./support/qa');
  5  | 
  6  | test.describe('AUTH FLOW SUITE', () => {
  7  |   test.describe('Smoke @smoke', () => {
  8  |     test('login and registration pages render correctly', async ({ page }) => {
  9  |       const auth = new AuthPage(page);
  10 | 
  11 |       await auth.openLogin();
  12 |       await expect(auth.loginEmail).toBeVisible();
  13 |       await expect(auth.loginPassword).toBeVisible();
  14 |       await expect(auth.loginButton).toBeVisible();
  15 | 
  16 |       await auth.openRegister();
  17 |       await expect(auth.registerFirstName).toBeVisible();
  18 |       await expect(auth.registerLastName).toBeVisible();
  19 |       await expect(auth.registerEmail).toBeVisible();
  20 |       await expect(auth.registerPassword).toBeVisible();
  21 |     });
  22 |   });
  23 | 
  24 |   test.describe('Regression @regression', () => {
  25 |     test('invalid login credentials are rejected', async ({ page }) => {
  26 |       const auth = new AuthPage(page);
  27 | 
  28 |       await auth.openLogin();
  29 |       await auth.login('not.registered@example.com', 'WrongPassword!');
  30 | 
  31 |       await expect(auth.error).toBeVisible();
  32 |       await assertRoute(page, /route=account\/login/);
  33 |     });
  34 | 
  35 |     test('empty login fields stay on login form and show warning state', async ({ page }) => {
  36 |       const auth = new AuthPage(page);
  37 | 
  38 |       await auth.openLogin();
  39 |       await auth.login('', '');
  40 | 
> 41 |       await expect(auth.error).toBeVisible();
     |                                ^ Error: toBeVisible can be only used with Locator object
  42 |       await expect(page).toHaveURL(/route=account\/login/);
  43 |     });
  44 | 
  45 |     test('logout blocks protected route access', async ({ page }) => {
  46 |       await openRoute(page, '/index.php?route=account/account');
  47 |       await expect(page).toHaveURL(/route=account\/login/);
  48 |     });
  49 | 
  50 |     test('account page remains protected without authenticated session', async ({ page }) => {
  51 |       const account = new AccountPage(page);
  52 | 
  53 |       await account.open();
  54 |       await expect(page).toHaveURL(/route=account\/login/);
  55 |     });
  56 | 
  57 |     test('logout route renders the account logout page', async ({ page }) => {
  58 |       const auth = new AuthPage(page);
  59 | 
  60 |       await auth.logout();
  61 |       await expect(auth.logoutHeading).toBeVisible();
  62 |     });
  63 |   });
  64 | });
  65 | 
```