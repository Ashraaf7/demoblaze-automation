import { type Page, expect, type Locator } from '@playwright/test';
import { NavBar } from './components/nav-var';
import { ProductPage } from './product-page';
import { step } from '../utils/step';
import { Logger } from '../utils/logger';


export class HomePage {

    //locators 
    private readonly productCard: Locator;
    private readonly productTitle: Locator;
    private readonly productPrice: Locator;

    //variables 
    private readonly page: Page;
    readonly nav: NavBar;
    //constructor 
    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.productCard = page.locator('.card-block');
        this.productTitle = page.getByRole('heading', { level: 4 });
        this.productPrice = page.getByRole('heading', { level: 5 });
    }
    //dynamic locators for product cards
    @step((title: string) => `Resolve Product Card "${title}"`)
    private productCardByTitle(title: string): Locator {
        Logger.debug(`Resolving the product card locator for "${title}"`);
        return this.productCard.filter({ has: this.page.getByRole('link', { name: title }) })
    }
    //actions
    @step('Navigate to Home Page')
    async navigateToHomePage() {
        Logger.info('Navigating to the home page');
        await this.page.goto('/index.html');
    }

    @step((title: string) => `Open Product "${title}"`)
    async clickOnProductByTitle(title: string) {
        Logger.info(`Opening product "${title}" from the home page`);
        await this.productCardByTitle(title).getByRole('link', { name: title }).click();
        return new ProductPage(this.page);
    }

    //assertions
    @step((title: string, price: string) => `Verify Home Page Product "${title}" Shows Price "${price}"`)
    async verifyProductDetails(title: string, price: string) {
        Logger.info(`Verifying the home page details of product "${title}" with price "${price}"`);
        const product = this.productCardByTitle(title);
        await expect(product.locator(this.productTitle)).toHaveText(title);
        await expect(product.locator(this.productPrice)).toHaveText(`$${price}`);
    }

}