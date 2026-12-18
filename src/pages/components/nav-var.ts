import { type Locator, type Page, expect } from '@playwright/test';
import { SignUpComponent } from './sign-up-component';
import { LoginComponent } from './login-component';
import { CartPage } from '../cart-page';



export class NavBar {

    //locators 
    private readonly loginLink: Locator;
    private readonly signUpLink: Locator;
    private readonly cartLink: Locator;
    private readonly logoutLink: Locator;
    private readonly welcomeMessage: Locator;

    //variables 
    private readonly page: Page;

    //constructor 
    constructor(page: Page) {
        this.page = page;
        this.loginLink = page.getByRole('link', { name: 'Log in' });
        this.signUpLink = page.getByRole('link', { name: 'Sign up' });
        this.cartLink = page.getByRole('link', { name: 'Cart' });
        this.logoutLink = page.getByRole('link', { name: 'Log out' });
        this.welcomeMessage = page.locator('#nameofuser');
    }


    //actions
    async clickLogin() {
        await this.loginLink.click();
        return new LoginComponent(this.page);
    }

    async clickSignUp() {
        await this.signUpLink.click();
        return new SignUpComponent(this.page);
    }

    async clickCart() {
        await this.cartLink.click();
        return new CartPage(this.page);
    }

    async clickLogout() {
        await this.logoutLink.click();
    }

    //assertions
    async verifyThatTheUserIsLoggedIn(username: string) {
        await expect(this.welcomeMessage).toHaveText(`Welcome ${username}`);
    }

    async verifyThatTheUserIsLoggedOut() {
        await expect(this.loginLink).toBeVisible();
        await expect(this.signUpLink).toBeVisible();
    }
}
