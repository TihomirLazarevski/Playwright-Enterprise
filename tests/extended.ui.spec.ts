import { CartLocators, HeaderLocators, LoginLocators, ProductLocators } from '../locators';
import { test, expect } from '../fixtures/qa';
test.beforeEach(async ({ catalog }) => catalog.open());
for (const term of ['HAMMER', 'Pliers']) {
  test(`SEARCH exact result relevance: ${term}`, async ({ catalog }) => {
    await catalog.search(term);
    await expect
      .poll(async () => {
        const names = await catalog.cards().allTextContents();
        return names.length > 0 && names.every((n) => n.toLowerCase().includes(term.toLowerCase()));
      })
      .toBe(true);
  });
}
test('SEARCH no matches for impossible term', async ({ catalog }) => {
  await catalog.search('qa-no-match-927461');
  await expect(catalog.cards()).toHaveCount(0);
});
test('SEARCH reset via empty query', async ({ catalog }) => {
  await catalog.search('hammer');
  await expect
    .poll(async () => {
      const n = await catalog.cards().allTextContents();
      return n.length > 0 && n.every((x) => x.toLowerCase().includes('hammer'));
    })
    .toBe(true);
  await catalog.search('');
  await expect
    .poll(async () =>
      (await catalog.cards().allTextContents()).some((n) => !n.toLowerCase().includes('hammer')),
    )
    .toBe(true);
});
test('CART selected product identity retained', async ({ catalog, page }) => {
  const name = await catalog.cards().first().innerText();
  await catalog.product();
  await page.getByTestId(ProductLocators.addToCart).click();
  await expect(page.getByTestId(HeaderLocators.cartQuantity)).toHaveText('1');
  await page.getByTestId(HeaderLocators.cart).click();
  await expect(page.getByTestId(CartLocators.productTitle).first()).toHaveText(name);
});
test('AUTH password field masks input', async ({ page }) => {
  await page.getByTestId(HeaderLocators.signIn).click();
  await expect(page.getByTestId(LoginLocators.password)).toHaveAttribute('type', 'password');
});
test('AUTH empty form does not authenticate', async ({ page }) => {
  await page.getByTestId(HeaderLocators.signIn).click();
  const url = page.url();
  await page.getByTestId(LoginLocators.submitButton).click();
  await expect(page.getByTestId(LoginLocators.email)).toBeVisible();
  expect(page.url()).toBe(url);
});
