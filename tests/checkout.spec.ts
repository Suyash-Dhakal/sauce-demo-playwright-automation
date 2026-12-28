import { test, expect } from '../fixtures/test.js';
import { CheckoutPage } from '../pages/checkout.page.js';
import type { CheckoutInfo } from '../types/checkout.types.js';

const info: CheckoutInfo = { firstName: 'Test', lastName: 'User', postalCode: '44600' };

test.describe('Checkout', () => {

  test('completes an order with valid details', async ({ checkoutPage }) => {
    await checkoutPage.fillInfo(info);
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('shows an error when first name is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillInfo({ ...info, firstName: '' });
    await expect(checkoutPage.error).toContainText('First Name is required');
  });

  test('shows an error when last name is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillInfo({ ...info, lastName: '' });
    await expect(checkoutPage.error).toContainText('Last Name is required');
  });
  
  test('shows an error when postal code is missing', async ({ checkoutPage }) => {
    await checkoutPage.fillInfo({ ...info, postalCode: '' });
    await expect(checkoutPage.error).toContainText('Postal Code is required');
  });

  test('cancel checkout returns to cart page', async ({ checkoutPage, page }) => {
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page).toHaveURL(/cart.html/);
    await expect(page.getByText('Your Cart')).toBeVisible();
  });

  test('back home button returns to inventory page', async ({ page, checkoutPage }) => {
    await checkoutPage.fillInfo(info);
    await checkoutPage.finish();
    await page.getByRole('button', { name: 'Back Home' }).click();
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });
});