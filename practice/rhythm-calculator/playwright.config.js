const { defineConfig, devices } = require('@playwright/test');
const path = require('path');

module.exports = defineConfig({
  testDir: './tests',
  reporter: 'list',
  use: {
    ...devices['Desktop Chrome'],
    baseURL: `file://${path.resolve(__dirname, 'index.html')}`,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
