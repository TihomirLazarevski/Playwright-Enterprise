import { APIRequestContext, expect } from '@playwright/test';
import { isProduct, Product } from '../schemas/product';
export class CatalogApi {
  constructor(private readonly request: APIRequestContext) {}
  async products(): Promise<Product[]> {
    const response = await this.request.get('/products');
    expect(response.status()).toBe(200);
    const body = await response.json();
    if (!Array.isArray(body.data) || !body.data.every(isProduct))
      throw new Error('Invalid product listing contract');
    expect(body.data.length).toBeGreaterThan(0);
    return body.data;
  }
}
