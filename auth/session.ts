import { Page, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { LoginPage } from '../pages/login';
import { environment } from '../config/environment';

export const AUTH_STATE = 'playwright/.auth/user.json';

export async function authenticate(page: Page): Promise<void> {
  const email = process.env.TEST_USER_EMAIL;
  const password = process.env.TEST_USER_PASSWORD;
  const successSelector = process.env.AUTH_SUCCESS_SELECTOR;

  if (!email || !password || !successSelector) {
    throw new Error('Dedicated test credentials and authentication success selector are required');
  }

  await page.goto(environment.baseURL);

  const login = new LoginPage(page);
  await login.open();
  await login.submit(email, password);

  await expect(page.locator(successSelector)).toBeVisible();

  await mkdir('playwright/.auth', { recursive: true });

  await page.context().storageState({
    path: AUTH_STATE,
  });
}
