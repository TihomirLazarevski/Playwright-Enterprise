import { test as base, expect } from '@playwright/test';
import { CatalogPage } from '../pages/catalog';
import { Logger } from '../utils/logger';

export const test = base.extend<{
  catalog: CatalogPage;
  logger: Logger;
}>({
  // eslint-disable-next-line no-empty-pattern -- Playwright fixture without dependencies
  logger: async ({}, use, info) => {
    await use(new Logger(`worker-${info.workerIndex}`));
  },

  page: async ({ page, logger }, use, info) => {
    const events: string[] = [];
    const started = Date.now();

    logger.info(`START: ${info.title}`);

    page.on('requestfailed', (request) => {
      const event = `${request.method()} request failed`;
      events.push(event);
      logger.warn(event);
    });

    page.on('pageerror', () => {
      events.push('Browser JavaScript error');
      logger.warn('Browser JavaScript error');
    });

    try {
      await use(page);
    } finally {
      logger.info(`END: ${info.title} | ${info.status} | ${Date.now() - started}ms`);

      if (events.length) {
        await info.attach('browser-diagnostics', {
          body: events.join('\n'),
          contentType: 'text/plain',
        });
      }
    }
  },

  catalog: async ({ page }, use) => {
    await use(new CatalogPage(page));
  },
});

export { expect };
