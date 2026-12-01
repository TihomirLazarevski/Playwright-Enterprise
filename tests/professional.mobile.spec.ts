import { HeaderLocators, LoginLocators } from '../locators';
import { test, expect } from '../fixtures/qa';
for (const width of [375, 768]) {
  test(`MOB-PRO login form usable at ${width}px`, async ({ page, catalog }) => {
    await page.setViewportSize({ width, height: 844 });
    await catalog.open();
    await page.getByTestId(HeaderLocators.signIn).click();
    await expect(page.getByTestId(LoginLocators.email)).toBeVisible();
    await expect(page.getByTestId(LoginLocators.password)).toBeVisible();
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth))
      .toBeLessThanOrEqual(0);
  });
}
