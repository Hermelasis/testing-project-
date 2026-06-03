const { test: base, expect } = require('@playwright/test');

const test = base.extend({
  page: async ({ page }, use, testInfo) => {
    const frontendErrors = [];

    page.on('pageerror', (error) => {
      frontendErrors.push(error.message || String(error));
    });

    await use(page);

    expect(
      frontendErrors,
      `Frontend JavaScript crash detected in test: ${testInfo.title}`
    ).toEqual([]);
  },
});

module.exports = { test, expect };
