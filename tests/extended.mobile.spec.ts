import { test, expect } from '../fixtures/qa';
for (const width of [320, 375, 390, 414, 768]) {
  test(`MOBILE catalog no horizontal overflow ${width}px`, async ({ page, catalog }) => {
    await page.setViewportSize({ width, height: 844 });
    await catalog.open();
    await expect
      .poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth))
      .toBeLessThanOrEqual(0);
  });
}
test('MOBILE search', async ({ catalog }) => {
  await catalog.open();
  await catalog.search('hammer');
  await expect
    .poll(async () => {
      const n = await catalog.cards().allTextContents();
      return n.length > 0 && n.every((x) => x.toLowerCase().includes('hammer'));
    })
    .toBe(true);
});
