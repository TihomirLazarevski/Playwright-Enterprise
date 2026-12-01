import { test, expect } from '@playwright/test';
for (const endpoint of ['/products', '/categories', '/brands']) {
  test(`CONTRACT ${endpoint} JSON media type`, async ({ request }) => {
    const r = await request.get(endpoint);
    expect(r.status()).toBe(200);
    expect(r.headers()['content-type']).toContain('application/json');
  });
}
for (const endpoint of ['/categories', '/brands']) {
  test(`CONTRACT ${endpoint} unique IDs`, async ({ request }) => {
    const r = await request.get(endpoint);
    expect(r.ok()).toBeTruthy();
    const rows = await r.json();
    expect(Array.isArray(rows)).toBe(true);
    expect(rows.length).toBeGreaterThan(0);
    const ids = rows.map((x: { id: unknown }) => x.id);
    expect(ids.every((id: unknown) => typeof id === 'string' && id.length > 0)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
  });
  test(`CONTRACT ${endpoint} names`, async ({ request }) => {
    const r = await request.get(endpoint);
    expect(r.ok()).toBeTruthy();
    const rows = await r.json();
    expect(rows.length).toBeGreaterThan(0);
    for (const row of rows) {
      expect(typeof row.name).toBe('string');
      expect(row.name.trim()).not.toBe('');
    }
  });
}
for (const term of ['hammer', 'pliers', 'saw']) {
  test(`API search ${term}`, async ({ request }) => {
    const r = await request.get('/products/search', { params: { q: term } });
    expect(r.status()).toBe(200);
    const body = await r.json();
    expect(Array.isArray(body.data)).toBe(true);
    expect(body.data.length).toBeGreaterThan(0);
    for (const row of body.data) expect(row.name.toLowerCase()).toContain(term);
  });
}
for (const index of [0, 1, 2, 3, 4]) {
  test(`API product detail consistency index ${index}`, async ({ request }) => {
    const r = await request.get('/products');
    expect(r.ok()).toBeTruthy();
    const { data } = await r.json();
    expect(data.length).toBeGreaterThan(index);
    const row = data[index];
    const detail = await request.get(`/products/${encodeURIComponent(row.id)}`);
    expect(detail.status()).toBe(200);
    expect(await detail.json()).toMatchObject({ id: row.id, name: row.name, price: row.price });
  });
}
