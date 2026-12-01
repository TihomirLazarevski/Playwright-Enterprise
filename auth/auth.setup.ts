import { test } from '@playwright/test';
import { authenticate } from '../auth/session';

test('AUTH-SETUP creates authenticated browser state', async ({ page }) => {
  await authenticate(page);
});
