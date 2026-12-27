import type { Page, Locator } from '@playwright/test';
import type { CheckoutInfo } from '../types/checkout.types.js';

export class CheckoutPage {
  readonly completeHeader: Locator;
  readonly error: Locator;

  constructor(private readonly page: Page) {
    this.completeHeader = page.getByTestId('complete-header');
    this.error = page.getByTestId('error');
  }

  async fillInfo(info: CheckoutInfo) {
    await this.page.getByPlaceholder('First Name').fill(info.firstName);
    await this.page.getByPlaceholder('Last Name').fill(info.lastName);
    await this.page.getByPlaceholder('Zip/Postal Code').fill(info.postalCode);
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async finish() {
    await this.page.getByRole('button', { name: 'Finish' }).click();
  }
}