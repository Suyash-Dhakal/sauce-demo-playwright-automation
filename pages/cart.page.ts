import type { Page, Locator } from "@playwright/test";

export class CartPage {
    readonly cartLink: Locator;
    readonly itemNames: Locator;
    readonly checkoutButton: Locator;
    readonly continueShoppingButton: Locator;
    readonly cartBadge: Locator;

    constructor(private readonly page: Page) {
        this.cartLink = page.getByTestId("shopping-cart-link");
        this.itemNames = page.getByTestId("inventory-item-name");
        this.checkoutButton = page.getByTestId("checkout");
        this.continueShoppingButton = page.getByTestId("continue-shopping");
        this.cartBadge = page.getByTestId("shopping-cart-badge");
    }

    async open() {
        await this.cartLink.click();
    }

    async removeItem(itemName: string) {
        await this.page
            .getByTestId("inventory-item")
            .filter({ hasText: itemName })
            .getByRole('button', { name: 'Remove' })
            .click();
    }

}