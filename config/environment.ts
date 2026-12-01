import 'dotenv/config';

function validateUrl(value: string): string {
  const url = new URL(value);

  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new Error('Only HTTP(S) URLs are supported');
  }

  return url.toString().replace(/\/$/, '');
}

function positiveInteger(value: string): number {
  const result = Number(value);

  if (!Number.isSafeInteger(result) || result < 1) {
    throw new Error('TEST_WORKERS must be a positive integer');
  }

  return result;
}

export const environment = Object.freeze({
  name: process.env.TEST_ENV || 'demo',
  baseURL: validateUrl(process.env.BASE_URL || 'https://practicesoftwaretesting.com'),
  apiURL: validateUrl(process.env.API_URL || 'https://api.practicesoftwaretesting.com'),
  workers: positiveInteger(process.env.TEST_WORKERS || '1'),
  isCI: !!process.env.CI,
});
