import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 90_000,
  expect: { timeout: 15_000 },
  retries: 1,
  reporter: [['list']],
  projects: [
    {
      name: 'chrome',
      use: {
        browserName: 'chromium',
        channel: 'chrome',
        headless: false,
        viewport: { width: 1440, height: 1200 },
        ignoreHTTPSErrors: true,
        trace: 'retain-on-failure',
      },
    },
    {
      name: 'chrome-mobile',
      use: {
        browserName: 'chromium',
        channel: 'chrome',
        ...devices['Pixel 7'],
        headless: false,
        ignoreHTTPSErrors: true,
        trace: 'retain-on-failure',
      },
    },
  ],
});
