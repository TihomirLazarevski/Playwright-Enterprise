import { CatalogLocators, HeaderLocators, LoginLocators } from '../locators';
import { test, expect } from '../fixtures/qa';
test('VIS-001 catalog search control', async ({ page, catalog }) => {
  await catalog.open();
  await expect(page.getByTestId(CatalogLocators.searchInput)).toHaveScreenshot('search-input.png');
});
test('VIS-002 authentication form control', async ({ page, catalog }) => {
  await catalog.open();
  await page.getByTestId(HeaderLocators.signIn).click();
  await expect(page.getByTestId(LoginLocators.submitButton)).toHaveScreenshot('login-submit.png');
});
