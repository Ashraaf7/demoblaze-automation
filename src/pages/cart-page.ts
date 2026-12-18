import { type Locator, type Page, expect } from '@playwright/test';
import { NavBar } from './components/nav-var';
import { acceptDialog } from '../utils/dialog';
import { PlaceOrderComponent } from './components/place-order-componenet';

export class CartPage {
    //locators 
    private readonly placeOrderButton: Locator;
    private readonly cartItems: Locator;
    private readonly totalPrice: Locator;

    //variables 
    private readonly page: Page;
    private readonly navBar: NavBar;

    //constructor 
    constructor(page: Page) {
        this.page = page;
        this.navBar = new NavBar(page);
        this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
        this.cartItems = page.locator('#tbodyid').getByRole('row');
        this.totalPrice = page.getByRole('heading', { level: 3 })
    }

    //dynamic locators
    private cartItemByName(productName: string): Locator {
        return this.cartItems.filter({ has: this.page.getByRole('cell', { name: productName }) }).first();
    }

    //actions
    async placeOrder() {
        await this.placeOrderButton.click();
        return new PlaceOrderComponent(this.page);
    }

    async deleteCartItem(productName: string) {
        await this.cartItemByName(productName).getByRole('link', { name: 'Delete' }).click();
    }

    //assertions
    async verifyCartTotal(expectedTotal: number) {
        await expect(this.totalPrice).toHaveText(expectedTotal.toString());
    }
    async verifyCartItemExists(productName: string) {
        await expect(this.cartItemByName(productName)).toBeVisible();
    }

    async verifyCartItemEmpty() {
        await expect(this.cartItems).toHaveCount(0);
    }
    async verifyProductDetails(productName: string, expectedPrice: number) {
        await expect(this.cartItemByName(productName)).toContainText(productName);
        await expect(this.cartItemByName(productName)).toContainText(expectedPrice.toString());
    }
}
