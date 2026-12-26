import { test, expect } from '@playwright/test';
import { InventoryPage } from '../pages/inventory.page.js'
import { LoginPage } from '../pages/login.page.js'
import { users } from '../utils/users.js'

test.describe('Inventory', () => {
    let inventoryPage: InventoryPage;

    test.beforeEach(async ({page}) => {
        const loginPage = new LoginPage(page);
        inventoryPage = new InventoryPage(page);

        await loginPage.goto();
        await loginPage.login(users.standard.username, users.standard.password);
    });

    test('shows the inventory page title', async () => {
        await expect(inventoryPage.title).toHaveText('Products');
    })

    test('shows 6 products', async () => {
        await expect(inventoryPage.items).toHaveCount(6);
    });

    test('adding a product to the cart updates the cart badge', async () => {
        await inventoryPage.addToCart('Sauce Labs Backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    test('adding multiple products to the cart updates the cart badge', async ()=> {
        await inventoryPage.addToCart('Sauce Labs Backpack');
        await inventoryPage.addToCart('Sauce Labs Bike Light');
        await expect(inventoryPage.cartBadge).toHaveText('2');
    });

    test('adding a product to the cart and then removing it updates the cart badge', async () => {
        await inventoryPage.addToCart('Sauce Labs Backpack');
        await expect(inventoryPage.cartBadge).toHaveText('1');

        // Remove the product from the cart, the cart badge is hidden when there are no products in the cart
        await inventoryPage.removeFromCart('Sauce Labs Backpack');
        
        await expect(inventoryPage.cartBadge).toBeHidden();
    });

    test('price of a product is displayed correctly', async () => {
        await expect(inventoryPage.productNames).toHaveCount(6);
        await expect(inventoryPage.productPrice).toHaveCount(6);

        await expect(inventoryPage.productNames.first()).toBeVisible();
        await expect(inventoryPage.productPrice.first()).toBeVisible();
    });

    // since it's static in sauce demo
    // test('sorting products by price from low to high works correctly', async () => {
    //     await inventoryPage.sortBy('lohi');
    //     await expect(inventoryPage.productNames.first()).toHaveText('Sauce Labs Onesie');
    //     await expect(inventoryPage.productPrice.first()).toHaveText('$7.99');
    // })

    // but in real world, we would need to check if the products are sorted correctly by price, since it can change over time
    test('sorting products by price from low to high works correctly', async () => {
        await inventoryPage.sortBy('lohi');
        const prices = await inventoryPage.productPrice.allTextContents();
        const sortedPrices = prices.map(price => Number(price.replace('$','')));

        expect(sortedPrices.length).toBeGreaterThan(1); // check if there are more than 1 product
        expect(sortedPrices).toEqual([...sortedPrices].sort((a, b) => a - b));
    });
});