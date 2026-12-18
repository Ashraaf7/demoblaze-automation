import { type Page, expect, type Locator } from '@playwright/test';
import { NavBar } from './components/nav-var';
import { acceptDialog } from '../utils/dialog';


export class ProductPage {
    //locators 
    private productTitle: Locator;
    private productPrice: Locator;
    private addToCartButton: Locator;

    //variables 
    private readonly page: Page;
    private readonly navBar: NavBar;

    //constructor 
    constructor(page: Page) {
        this.page = page;
        this.navBar = new NavBar(page);
        this.productTitle = page.locator('h2');
        this.productPrice = page.locator('h3');
        this.addToCartButton = page.getByRole('link', { name: 'Add to Cart' });
    }

    //actions
    async navigateToSpecificProduct(productId: number) {
        await this.page.goto(`/prod.html?idp_=${productId}`);
    }
    async addToCart() {
        const dialogMessage = await acceptDialog(this.page, async () => {
            await this.addToCartButton.click();
        });
        expect(dialogMessage).toBe('Product added.');
    }

    //assertions
    async verifyProductDetails(expectedTitle: string, expectedPrice: string) {
        await expect(this.productTitle).toHaveText(expectedTitle);
        await expect(this.productPrice).toHaveText(`$${expectedPrice} *includes tax`);
    }
}