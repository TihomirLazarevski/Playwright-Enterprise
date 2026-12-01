import { test, expect } from '@playwright/test';
import { CatalogApi } from '../api/catalog';
import { isProduct } from '../schemas/product';
test('SCHEMA-001 listing conforms to typed product contract', async ({ request }) => {
  const products = await new CatalogApi(request).products();
  expect(products.every(isProduct)).toBe(true);
});
for (const field of ['id', 'name', 'price'] as const)
  test(`SCHEMA rejects missing ${field}`, () => {
    const p: Record<string, unknown> = { id: 'test', name: 'Hammer', price: 12 };
    delete p[field];
    expect(isProduct(p)).toBe(false);
  });
