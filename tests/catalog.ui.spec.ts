import {
  CartLocators,
  CatalogLocators,
  HeaderLocators,
  LoginLocators,
  ProductLocators,
} from '../locators';
import { test, expect } from '../fixtures/qa';
import { CatalogPage } from '../pages/catalog';
import AxeBuilder from '@axe-core/playwright';
test.beforeEach(async ({ catalog }) => {
  await catalog.open();
});
test('CAT-001 @smoke catalog displays products', async ({ page }) => {
  await expect(new CatalogPage(page).cards().first()).toBeVisible();
});
for (const [id, term] of [
  ['CAT-002', 'hammer'],
  ['CAT-003', 'pliers'],
  ['CAT-004', 'saw'],
])
  test(`${id} search ${term}`, async ({ page }) => {
    const catalog = new CatalogPage(page);
    await catalog.search(term);
    await expect
      .poll(async () => {
        const names = await catalog.cards().allTextContents();
        return names.length > 0 && names.every((n) => n.toLowerCase().includes(term));
      })
      .toBe(true);
  });
test('CAT-005 product detail matches catalog', async ({ page }) => {
  const catalog = new CatalogPage(page);
  const name = await catalog.cards().first().innerText();
  await catalog.product();
  await expect(page.getByTestId(CatalogLocators.productName)).toHaveText(name);
});
test('CART-001 add product to cart', async ({ page }) => {
  await new CatalogPage(page).product();
  await page.getByTestId(ProductLocators.addToCart).click();
  await expect(page.getByTestId(HeaderLocators.cartQuantity)).toHaveText('1');
  await page.getByTestId(HeaderLocators.cart).click();
  await expect(page.getByTestId(CartLocators.productTitle).first()).toBeVisible();
});
test('AUTH-001 @smoke invalid credentials rejected', async ({ page }) => {
  await page.getByTestId(HeaderLocators.signIn).click();
  await page.getByTestId(LoginLocators.email).fill('invalid-user@example.test');
  await page.getByTestId(LoginLocators.password).fill('InvalidPassword123!');
  await page.getByTestId(LoginLocators.submitButton).click();
  await expect(page.getByTestId(LoginLocators.errorMessage)).toBeVisible();
});
test('A11Y-001 @a11y catalog WCAG A/AA audit', async ({ page }, info) => {
  test.setTimeout(90000);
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
