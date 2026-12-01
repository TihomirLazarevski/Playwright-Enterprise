import { defineConfig, devices } from '@playwright/test';
import { environment } from './config/environment';
const ci = environment.isCI;
const chrome = ci ? {} : { channel: 'chrome' };
const baseURL = environment.baseURL;
const apiURL = environment.apiURL;
for (const value of [baseURL, apiURL]) {
  if (!['http:', 'https:'].includes(new URL(value).protocol))
    throw new Error('Only HTTP(S) test targets are supported');
}
export default defineConfig({
  testDir: './tests',
  timeout: 45000,
  expect: { timeout: 10000 },
  fullyParallel: false,
  workers: environment.workers,
  forbidOnly: true,
  retries: 0,
  reporter: [
    ['list'],
    ['allure-playwright', { resultsDir: 'allure-results' }],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'reports/junit.xml' }],
    ['json', { outputFile: 'reports/results.json' }],
  ],
  use: {
    testIdAttribute: 'data-test',
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off',
  },
  projects: [
    { name: 'unit', testMatch: /.*\.unit\.spec\.ts/ },
    {
      name: 'chromium',
      testMatch: /.*\.ui\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], ...chrome },
    },
    ...(ci
      ? [
          {
            name: 'firefox',
            testMatch: /.*\.ui\.spec\.ts/,
            use: { ...devices['Desktop Firefox'] },
          },
          { name: 'webkit', testMatch: /.*\.ui\.spec\.ts/, use: { ...devices['Desktop Safari'] } },
        ]
      : []),
    {
      name: 'mobile',
      testMatch: /.*\.mobile\.spec\.ts/,
      use: { ...devices['Pixel 7'], ...chrome },
    },
    { name: 'api', testMatch: /.*\.api\.spec\.ts/, use: { baseURL: apiURL } },
    {
      name: 'visual',
      testMatch: /.*\.visual\.spec\.ts/,
      use: { ...devices['Desktop Chrome'], ...chrome },
      expect: { toHaveScreenshot: { animations: 'disabled', maxDiffPixelRatio: 0.01 } },
    },
  ],
});
