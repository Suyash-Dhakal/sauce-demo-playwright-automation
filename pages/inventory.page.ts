import type { Page, Locator } from "@playwright/test";

export class InventoryPage {
    readonly title: Locator;
    readonly items: Locator;
    readonly cartBadge: Locator;
    readonly productPrice: Locator;
    readonly productNames: Locator;
    readonly productSortContainer: Locator;

    constructor(private readonly page: Page) {
        this.title = page.getByTestId("title");
        this.items = page.getByTestId("inventory-item");
        this.cartBadge = page.getByTestId("shopping-cart-badge");
        this.productNames = page.getByTestId('inventory-item-name');
        this.productPrice = page.getByTestId("inventory-item-price");
        this.productSortContainer = page.getByTestId('product-sort-container');
    }

    async addToCart(productName: string) {
        await this.items
            .filter({ hasText: productName })
            .getByRole('button', { name: 'Add to cart' })
            .click();
    }

    async removeFromCart(productName: string) {
        await this.items
            .filter({ hasText: productName })
            .getByRole('button', { name: 'Remove' })
            .click();
    }

    async sortBy(value: string) {
        await this.productSortContainer.selectOption(value);
    }
}