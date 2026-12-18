import { type Page, expect, type Locator } from '@playwright/test';
import { NavBar } from './components/nav-var';
import { acceptDialog } from '../utils/dialog';
import { step } from '../utils/step';
import { Logger } from '../utils/logger';


export class ProductPage {
    //locators 
    private productTitle: Locator;
    private productPrice: Locator;
    private addToCartButton: Locator;

    //variables 
    private readonly page: Page;
    readonly navBar: NavBar;

    //constructor 
    constructor(page: Page) {
        this.page = page;
        this.navBar = new NavBar(page);
        this.productTitle = page.locator('h2');
        this.productPrice = page.locator('h3');
        this.addToCartButton = page.getByRole('link', { name: 'Add to Cart' });
    }

    //actions
    @step((productId: number) => `Navigate to Product Page "${productId}"`)
    async navigateToSpecificProduct(productId: number) {
        Logger.info(`Navigating to product with id "${productId}"`);
        await this.page.goto(`/prod.html?idp_=${productId}`);
    }

    @step('Add Product to Cart')
    async addToCart() {
        Logger.info('Adding the product to the cart');
        const dialogMessage = await acceptDialog(this.page, async () => {
            await this.addToCartButton.click();
        });
        Logger.debug('Add to cart dialog received', { dialogMessage });
        expect(dialogMessage).toBe('Product added.');
    }

    //assertions
    @step((expectedTitle: string, expectedPrice: string) => `Verify Product Page Details for "${expectedTitle}" Priced "${expectedPrice}"`)
    async verifyProductDetails(expectedTitle: string, expectedPrice: string) {
        Logger.info(`Verifying the product page shows title "${expectedTitle}" with price "${expectedPrice}"`);
        await expect(this.productTitle).toHaveText(expectedTitle);
        await expect(this.productPrice).toHaveText(`$${expectedPrice} *includes tax`);
    }
}