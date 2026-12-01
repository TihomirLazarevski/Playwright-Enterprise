import { test, expect } from '../fixtures/qa';
for (const status of [500, 503]) {
  test(`MOCK-${status} catalog handles failed product response and recovers`, async ({
    page,
    catalog,
  }) => {
    const match = /\/products(?:\?.*)?$/;
    let intercepted = 0;
    await page.route(match, async (route) => {
      if (route.request().resourceType() === 'document') return route.continue();
      intercepted++;
      await route.fulfill({
        status,
        contentType: 'application/json',
        body: JSON.stringify({ message: 'Synthetic failure' }),
      });
    });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect.poll(() => intercepted).toBeGreaterThan(0);
    await expect(catalog.cards()).toHaveCount(0);
    await page.unroute(match);
    await catalog.open();
    await expect(catalog.cards().first()).toBeVisible();
  });
}
