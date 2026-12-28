import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page.js';
import { InventoryPage } from '../pages/inventory.page.js';
import { CartPage } from '../pages/cart.page.js';
import { CheckoutPage } from '../pages/checkout.page.js';
import { users } from '../utils/users.js';

type Fixtures = {
    inventoryPage: InventoryPage;
    cartPage: CartPage;
    checkoutPage: CheckoutPage;
}

export const test = base.extend<Fixtures>({
    inventoryPage: async ({ page }, use) => {
        // setup
        const loginPage = new LoginPage(page);
        await loginPage.goto();
        await loginPage.login(users.standard.username, users.standard.password);

        // hand it off to those page where i need to be logged in before using the page
        await use(new InventoryPage(page));
    },

    cartPage: async ( { inventoryPage, page }, use) => {
        await inventoryPage.addToCart('Sauce Labs Backpack');
        const cartPage = new CartPage(page);
        await cartPage.open();
        await use(cartPage);
    },

    checkoutPage: async ({ cartPage, page }, use) => {
        await cartPage.checkoutButton.click();
        await use(new CheckoutPage(page));
    }
});

export { expect } from '@playwright/test';