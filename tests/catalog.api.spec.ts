import { test, expect } from '@playwright/test';
async function products(request: import('@playwright/test').APIRequestContext) {
  const response = await request.get('/products');
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);
  return body.data;
}
test('API-001 @smoke product listing contract', async ({ request }) => {
  await products(request);
});
test('API-002 unique product identifiers', async ({ request }) => {
  const rows = await products(request);
  const ids = rows.map((p: { id: string }) => p.id);
  expect(ids.every((id: unknown) => typeof id === 'string' && id.length > 0)).toBe(true);
  expect(new Set(ids).size).toBe(ids.length);
});
test('API-003 product names and prices', async ({ request }) => {
  for (const p of await products(request)) {
    expect(typeof p.name).toBe('string');
    expect(p.name.trim().length).toBeGreaterThan(0);
    expect(typeof p.price).toBe('number');
    expect(p.price).toBeGreaterThanOrEqual(0);
  }
});
test('API-004 product detail consistency', async ({ request }) => {
  const [p] = await products(request);
  const r = await request.get(`/products/${encodeURIComponent(p.id)}`);
  expect(r.status()).toBe(200);
  const detail = await r.json();
  expect(detail.id).toBe(p.id);
  expect(detail.name).toBe(p.name);
  expect(detail.price).toBe(p.price);
});
test('API-005 missing product returns 404', async ({ request }) => {
  expect((await request.get('/products/00000000-0000-0000-0000-000000000000')).status()).toBe(404);
});
for (const endpoint of ['/categories', '/brands'])
  test(`API reference data ${endpoint}`, async ({ request }) => {
    const r = await request.get(endpoint);
    expect(r.status()).toBe(200);
    const data = await r.json();
    expect(Array.isArray(data)).toBe(true);
    expect(data.length).toBeGreaterThan(0);
  });
