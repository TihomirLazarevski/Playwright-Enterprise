import { LoginLocators } from '../locators';
import { Page, expect } from '@playwright/test';
import { Header } from '../components/header';
export class LoginPage {
  constructor(private readonly page: Page) {}
  async open() {
    await new Header(this.page).signIn();
    await expect(this.page.getByTestId(LoginLocators.email)).toBeVisible();
  }
  async submit(email: string, password: string) {
    await this.page.getByTestId(LoginLocators.email).fill(email);
    await this.page.getByTestId(LoginLocators.password).fill(password);
    await this.page.getByTestId(LoginLocators.submitButton).click();
  }
}
