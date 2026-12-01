import { test, expect } from '@playwright/test';
import { CatalogPage } from '../pages/catalog';
test('MOB-001 catalog fits mobile viewport', async ({ page }) => {
  await new CatalogPage(page).open();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    await page.evaluate(() => window.innerWidth),
  );
});
