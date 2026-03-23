import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
testDir: './tests',
fullyParallel: true,
forbidOnly: !!process.env.CI,
retries: process.env.CI ? 2 : 1,
workers: process.env.CI ? 1 : undefined,
timeout: 30_000,
expect: {
  timeout: 10_000,
},

reporter: [
  ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ['list'],
  ['junit', { outputFile: 'test-results/junit.xml' }],
],

use: {
  baseURL: process.env.BASE_URL ?? 'https://blog.agibank.com.br',
  trace: 'on-first-retry',
  screenshot: 'only-on-failure',
  video: 'on-first-retry',
  actionTimeout: 15_000,
  navigationTimeout: 30_000,
},

projects: [
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
  },
  {
    name: 'webkit',
    use: { ...devices['Desktop Safari'] },
  },
],
});