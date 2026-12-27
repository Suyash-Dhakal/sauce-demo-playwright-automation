import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
import { InventoryPage } from '../pages/inventory.page.js';
import { CartPage } from '../pages/cart.page.js';
import { CheckoutPage } from '../pages/checkout.page.js';
import { users } from '../utils/users.js';
import type { CheckoutInfo } from '../types/checkout.types.js';

const info: CheckoutInfo = { firstName: 'Test', lastName: 'User', postalCode: '44600' };

test.describe('Checkout', () => {
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await cartPage.open();
    await cartPage.checkoutButton.click();
  });

  test('completes an order with valid details', async () => {
    await checkoutPage.fillInfo(info);
    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('shows an error when first name is missing', async () => {
    await checkoutPage.fillInfo({ ...info, firstName: '' });
    await expect(checkoutPage.error).toContainText('First Name is required');
  });

  test('shows an error when last name is missing', async () => {
    await checkoutPage.fillInfo({ ...info, lastName: '' });
    await expect(checkoutPage.error).toContainText('Last Name is required');
  });
  
  test('shows an error when postal code is missing', async () => {
    await checkoutPage.fillInfo({ ...info, postalCode: '' });
    await expect(checkoutPage.error).toContainText('Postal Code is required');
  });

  test('cancel checkout returns to cart page', async ({ page }) => {
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page).toHaveURL(/cart.html/);
    await expect(page.getByText('Your Cart')).toBeVisible();
  });

  test('back home button returns to inventory page', async ({ page }) => {
    await checkoutPage.fillInfo(info);
    await checkoutPage.finish();
    await page.getByRole('button', { name: 'Back Home' }).click();
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.getByText('Products')).toBeVisible();
  });
});