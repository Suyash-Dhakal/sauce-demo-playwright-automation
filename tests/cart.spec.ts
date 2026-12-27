import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
import { InventoryPage } from '../pages/inventory.page.js';
import { CartPage } from '../pages/cart.page.js';
import { users } from '../utils/users.js';

test.describe('Cart', () => {
    const product = 'Sauce Labs Backpack';
    let cartPage: CartPage;

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        cartPage = new CartPage(page);

        await loginPage.goto();
        await loginPage.login(users.standard.username, users.standard.password);
        await inventoryPage.addToCart(product);
        await cartPage.open();
    });

    test('added product appears in the cart', async ({ page }) => {
        await expect(cartPage.itemNames).toHaveText([product]);
    });

    test('removing a product empties the cart', async ({ page }) => {
        await cartPage.removeItem(product);

        await expect(cartPage.itemNames).toHaveCount(0);
    });

    test('checkout button & continue shopping button should be visible', async ({ page }) => {
        await expect(cartPage.checkoutButton).toBeVisible();
        await expect(cartPage.continueShoppingButton).toBeVisible();
    });

    test('remove products from cart updates the cart badge count', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        await cartPage.continueShoppingButton.click(); // back to inventory page

        await inventoryPage.addToCart('Sauce Labs Bike Light');
        await inventoryPage.addToCart('Sauce Labs Bolt T-Shirt');

        await expect(inventoryPage.cartBadge).toHaveText('3'); //since we already added one product in the beforeEach hook

        // go back to cart page
        await cartPage.open();

        await cartPage.removeItem('Sauce Labs Backpack');
        await expect(inventoryPage.cartBadge).toHaveText('2');

        await cartPage.removeItem('Sauce Labs Bike Light');
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    test('removing last product from cart removes the cart badge', async ({ page }) => {
        await cartPage.removeItem(product);
        await expect(cartPage.itemNames).toHaveCount(0);
        await expect(cartPage.cartBadge).toBeHidden(); 
    });

})