const { expect } = require('../fixtures/baseTest');

async function openRoute(page, route) {
  await page.goto(route, { waitUntil: 'domcontentloaded' });
}

async function assertRoute(page, routeRegex) {
  await expect(page).toHaveURL(routeRegex);
}

async function assertNoBlankPage(page) {
  await expect(page.locator('body')).toBeVisible();
  const metrics = await page.evaluate(() => {
    const body = document.body;
    return {
      text: (body?.innerText || '').trim().length,
      width: body?.scrollWidth || 0,
      height: body?.scrollHeight || 0,
    };
  });

  expect(metrics.height).toBeGreaterThan(100);
  expect(metrics.width).toBeGreaterThan(100);
  expect(metrics.text).toBeGreaterThan(5);
}

async function measureDomContentLoaded(page, route = '/') {
  const start = Date.now();
  await page.goto(route, { waitUntil: 'domcontentloaded' });
  return Date.now() - start;
}

module.exports = {
  openRoute,
  assertRoute,
  assertNoBlankPage,
  measureDomContentLoaded,
};
