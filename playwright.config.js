const { defineConfig } = require('@playwright/test');

const runBothDemos = process.env.RUN_BOTH_DEMOS === '1';

const projects = runBothDemos
  ? [
      {
        name: 'demo2',
        use: { baseURL: 'https://demo2.openwebcreations.eu' },
      },
      {
        name: 'demo3',
        use: { baseURL: 'https://demo3.openwebcreations.eu' },
      },
    ]
  : [
      {
        name: process.env.DEMO_TARGET || 'demo2',
        use: {
          baseURL: process.env.BASE_URL || 'https://demo2.openwebcreations.eu',
        },
      },
    ];

module.exports = defineConfig({
  testDir: './tests',
  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 2 : 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    channel: process.env.PW_CHANNEL || 'chrome',
    headless: true,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: process.env.PW_VIDEO || 'off',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },
  projects,
});
