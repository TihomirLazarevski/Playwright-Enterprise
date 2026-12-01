import {
  CartLocators,
  CatalogLocators,
  HeaderLocators,
  LoginLocators,
  ProductLocators,
} from '../locators';
import { test, expect } from '../fixtures/qa';
import { Header } from '../components/header';
import { LoginPage } from '../pages/login';
import { CatalogApi } from '../api/catalog';
test('E2E-001 search to product to cart preserves identity', async ({ page, catalog }) => {
  await catalog.open();
  await catalog.search('hammer');
  await expect
    .poll(
      async () =>
        (await catalog.cards().allTextContents()).every((n) =>
          n.toLowerCase().includes('hammer'),
        ) && (await catalog.cards().count()) > 0,
    )
    .toBe(true);
  const name = await catalog.cards().first().innerText();
  await catalog.product();
  await expect(page.getByTestId(CatalogLocators.productName)).toHaveText(name);
  await page.getByTestId(ProductLocators.addToCart).click();
  await expect(page.getByTestId(HeaderLocators.cartQuantity)).toHaveText('1');
  await new Header(page).cart();
  await expect(page.getByTestId(CartLocators.productTitle).first()).toHaveText(name);
});
test('AUTH-007 invalid login stays unauthenticated', async ({ page, catalog }) => {
  await catalog.open();
  const login = new LoginPage(page);
  await login.open();
  await login.submit('portfolio-invalid@example.test', 'InvalidPassword123!');
  await expect(page.getByTestId(LoginLocators.errorMessage)).toBeVisible();
  await expect(page.getByTestId(LoginLocators.submitButton)).toBeVisible();
});
test('E2E-002 UI product exists in API listing', async ({ catalog, playwright }) => {
  const request = await playwright.request.newContext({
    baseURL: process.env.API_URL || 'https://api.practicesoftwaretesting.com',
  });
  try {
    const products = await new CatalogApi(request).products();
    await catalog.open();
    const name = await catalog.cards().first().innerText();
    expect(products.map((p) => p.name)).toContain(name);
  } finally {
    await request.dispose();
  }
});
