import { HeaderLocators, LoginLocators } from '../locators';
import { test, expect } from '../fixtures/qa';
import AxeBuilder from '@axe-core/playwright';
for (const screen of ['login', 'product'] as const) {
  test(`A11Y @a11y ${screen} WCAG audit`, async ({ page, catalog }, info) => {
    test.setTimeout(90000);
    await catalog.open();
    if (screen === 'login') {
      await page.getByTestId(HeaderLocators.signIn).click();
      await expect(page.getByTestId(LoginLocators.email)).toBeVisible();
    } else await catalog.product();
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    await info.attach('axe-results', {
      body: JSON.stringify(result, null, 2),
      contentType: 'application/json',
    });
    expect(
      result.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        targets: v.nodes.map((n) => n.target),
      })),
    ).toEqual([]);
  });
}
