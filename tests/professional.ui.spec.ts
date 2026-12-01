import {
  CartLocators,
  CatalogLocators,
  HeaderLocators,
  LoginLocators,
  ProductLocators,
} from '../locators';
import { test, expect } from '../fixtures/qa';
test.beforeEach(async ({ catalog }) => catalog.open());
for (const [id, control] of [
  ['CAT-006', CatalogLocators.searchInput],
  ['CAT-007', CatalogLocators.searchButton],
  ['CAT-008', HeaderLocators.signIn],
]) {
  test(`${id} catalog control ${control} is enabled`, async ({ page }) => {
    await expect(page.getByTestId(control)).toBeVisible();
    await expect(page.getByTestId(control)).toBeEnabled();
  });
}
for (const [id, control] of [
  ['AUTH-004', LoginLocators.email],
  ['AUTH-005', LoginLocators.password],
  ['AUTH-006', LoginLocators.submitButton],
]) {
  test(`${id} login control ${control} is enabled`, async ({ page }) => {
    await page.getByTestId(HeaderLocators.signIn).click();
    await expect(page.getByTestId(control)).toBeVisible();
    await expect(page.getByTestId(control)).toBeEnabled();
  });
}
test('CART-003 repeated add increments quantity', async ({ page, catalog }) => {
  await catalog.product();
  for (const quantity of ['1', '2']) {
    await page.getByTestId(ProductLocators.addToCart).click();
    await expect(page.getByTestId(HeaderLocators.cartQuantity)).toHaveText(quantity);
  }
});
test('CHECK-001 @checkout cart retains item on reload', async ({ page, catalog }) => {
  const name = await catalog.cards().first().innerText();
  await catalog.product();
  await page.getByTestId(ProductLocators.addToCart).click();
  await expect(page.getByTestId(HeaderLocators.cartQuantity)).toHaveText('1');
  await page.getByTestId(HeaderLocators.cart).click();
  await expect(page.getByTestId(CartLocators.productTitle).first()).toHaveText(name);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.getByTestId(CartLocators.productTitle).first()).toHaveText(name);
});
