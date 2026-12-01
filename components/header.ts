import { HeaderLocators } from '../locators';
import { Page } from '@playwright/test';
export class Header {
  constructor(private readonly page: Page) {}
  async signIn() {
    await this.page.getByTestId(HeaderLocators.signIn).click();
  }
  async cart() {
    await this.page.getByTestId(HeaderLocators.cart).click();
  }
}
