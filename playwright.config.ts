import { defineConfig, devices } from '@playwright/test';
import { env } from './src/config/env';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: env.isCI,
  retries: env.isCI ? 2 : 0,
  workers: env.isCI ? 4 : 3,
  timeout: 60 * 1000,
  globalSetup: require.resolve('./src/config/clear-allure-results'),
  reporter: [['list'], ['./src/reporter/allure-reporter.ts', { resultsDir: 'allure-results', suiteTitle: true }]],
  use: {
    baseURL: env.baseUrl,
    screenshot: 'on',
    video: 'on',
    trace: 'on',
    actionTimeout: 15 * 1000,
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'ui',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: '**/api/**',
    },
    {
      name: 'api',
      use: { ...devices['Desktop Chrome'] },
      testDir: './tests/api',
    },
  ]
});
