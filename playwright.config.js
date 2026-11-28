
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',

 fullyParallel: false,
workers: 1,
maxFailures: 0,
retries: 2,

  reporter: [
    ['list'],
    ['html', {
      outputFolder: 'reports/html-report',
      open: 'never'
    }]
  ],

  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com',
    browserName: 'chromium',
    headless: false,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure'
  },

  timeout: 90000,

  expect: {
    timeout: 5000
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] }
    }
  ],

  outputDir: 'reports/test-results'
});
