import { type Page, expect, type Locator } from '@playwright/test';
import { NavBar } from './components/nav-var';
import { ProductPage } from './product-page';


export class HomePage {

    //locators 
    private readonly productCard: Locator;
    private readonly productTitle: Locator;
    private readonly productPrice: Locator;

    //variables 
    private readonly page: Page;
    private readonly nav: NavBar;
    //constructor 
    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.productCard = page.locator('.card-block');
        this.productTitle = page.getByRole('heading', { level: 4 });
        this.productPrice = page.getByRole('heading', { level: 5 });
    }
    //dynamic locators for product cards
    private productCardByTitle(title: string): Locator {
        return this.productCard.filter({ has: this.page.getByRole('link', { name: title }) })
    }
    //actions
    async navigateToHomePage() {
        await this.page.goto('/index.html');
    }

    async clickOnProductByTitle(title: string) {
        await this.productCardByTitle(title).click();
        return new ProductPage(this.page);
    }

    //assertions
    async verifyProductDetails(title: string, price: string) {
        const product = this.productCardByTitle(title);
        await expect(product.locator(this.productTitle)).toHaveText(title);
        await expect(product.locator(this.productPrice)).toHaveText(`$${price}`);
    }

}