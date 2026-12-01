import { defineConfig, devices } from '@playwright/test';
import { environment } from './config/environment';
import { AUTH_STATE } from './auth/session';

export default defineConfig({
  testDir: '.',
  workers: 1,
  forbidOnly: true,
  use: {
    baseURL: environment.baseURL,
    testIdAttribute: 'data-test',
    ...devices['Desktop Chrome'],
    ...(environment.isCI ? {} : { channel: 'chrome' }),
    trace: 'off',
    screenshot: 'off',
    video: 'off',
  },
  projects: [
    {
      name: 'auth-setup',
      testMatch: /auth\.setup\.ts/,
    },
    {
      name: 'authenticated',
      testMatch: /.*\.auth\.spec\.ts/,
      dependencies: ['auth-setup'],
      use: {
        storageState: AUTH_STATE,
      },
    },
  ],
});
