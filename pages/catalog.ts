import { CatalogLocators } from '../locators';
import { Page, expect } from '@playwright/test';
export class CatalogPage {
  constructor(readonly page: Page) {}
  readonly cards = () => this.page.getByTestId(CatalogLocators.productName);
  async open() {
    const response = await this.page.goto('/', { waitUntil: 'domcontentloaded', timeout: 30000 });
    expect(response?.ok(), `Catalog HTTP status: ${response?.status()}`).toBeTruthy();
    await expect(this.cards().first()).toBeVisible();
  }
  async search(term: string) {
    await this.page.getByTestId(CatalogLocators.searchInput).fill(term);
    await this.page.getByTestId(CatalogLocators.searchButton).click();
  }
  async product() {
    await this.page.locator(CatalogLocators.productLink).first().click();
    await expect(this.page.getByTestId(CatalogLocators.productName)).toBeVisible();
  }
}
