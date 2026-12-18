import { type Locator, type Page, expect } from '@playwright/test';
import { NavBar } from './components/nav-var';
import { acceptDialog } from '../utils/dialog';
import { PlaceOrderComponent } from './components/place-order-componenet';
import { step } from '../utils/step';
import { Logger } from '../utils/logger';

export class CartPage {
    //locators 
    private readonly placeOrderButton: Locator;
    private readonly cartItems: Locator;
    private readonly totalPrice: Locator;

    //variables 
    private readonly page: Page;
    readonly navBar: NavBar;

    //constructor 
    constructor(page: Page) {
        this.page = page;
        this.navBar = new NavBar(page);
        this.placeOrderButton = page.getByRole('button', { name: 'Place Order' });
        this.cartItems = page.locator('#tbodyid').getByRole('row');
        this.totalPrice = page.getByRole('heading', { level: 3 })
    }

    //dynamic locators
    @step((productName: string) => `Resolve Cart Item Row "${productName}"`)
    private cartItemByName(productName: string): Locator {
        Logger.debug(`Resolving the cart row locator for product "${productName}"`);
        return this.cartItems.filter({ has: this.page.getByRole('cell', { name: productName }) }).first();
    }

    //actions
    @step('Place Order')
    async placeOrder() {
        Logger.info('Placing order from the cart');
        await this.placeOrderButton.click();
        return new PlaceOrderComponent(this.page);
    }

    @step((productName: string) => `Delete Product "${productName}" from Cart`)
    async deleteCartItem(productName: string) {
        Logger.info(`Removing product "${productName}" from the cart`);
        await this.cartItemByName(productName).getByRole('link', { name: 'Delete' }).click();
        Logger.info(`Product "${productName}" was removed from the cart`);
    }

    //assertions
    @step((expectedTotal: number) => `Verify Cart Total Is "${expectedTotal}"`)
    async verifyCartTotal(expectedTotal: number) {
        Logger.info(`Verifying that the cart total is "${expectedTotal}"`);
        await expect(this.totalPrice).toHaveText(expectedTotal.toString());
    }

    @step((productName: string) => `Verify Cart Contains Product "${productName}"`)
    async verifyCartItemExists(productName: string) {
        Logger.info(`Verifying that product "${productName}" is in the cart`);
        await expect(this.cartItemByName(productName)).toBeVisible();
    }

    @step('Verify Cart Is Empty')
    async verifyCartItemEmpty() {
        Logger.info('Verifying that the cart is empty');
        await expect(this.cartItems).toHaveCount(0);
    }

    @step((productName: string, expectedPrice: number) => `Verify Cart Product "${productName}" Details Show Price "${expectedPrice}"`)
    async verifyProductDetails(productName: string, expectedPrice: number) {
        Logger.info(`Verifying the cart details of product "${productName}" with price "${expectedPrice}"`);
        await expect(this.cartItemByName(productName)).toContainText(productName);
        await expect(this.cartItemByName(productName)).toContainText(expectedPrice.toString());
    }
}
