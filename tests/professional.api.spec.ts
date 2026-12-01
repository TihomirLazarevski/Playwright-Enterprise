import { test, expect } from '@playwright/test';
for (const endpoint of ['/products', '/categories', '/brands']) {
  test(`API-PRO ${endpoint} valid JSON payload`, async ({ request }) => {
    const response = await request.get(endpoint);
    expect(response.status()).toBe(200);
    const payload = await response.json();
    const rows = endpoint === '/products' ? payload.data : payload;
    expect(Array.isArray(rows)).toBe(true);
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows)
      expect(row).toEqual(
        expect.objectContaining({ id: expect.any(String), name: expect.any(String) }),
      );
  });
}
for (const field of ['id', 'name', 'price'] as const) {
  test(`API-PRO product ${field} stable across reads`, async ({ request }) => {
    const listing = await request.get('/products');
    expect(listing.ok()).toBeTruthy();
    const { data } = await listing.json();
    expect(data.length).toBeGreaterThan(0);
    const path = `/products/${encodeURIComponent(data[0].id)}`;
    const first = await request.get(path);
    const second = await request.get(path);
    expect(first.ok()).toBeTruthy();
    expect(second.ok()).toBeTruthy();
    const a = await first.json();
    const b = await second.json();
    expect(a[field]).toBeDefined();
    expect(b[field]).toEqual(a[field]);
  });
}
