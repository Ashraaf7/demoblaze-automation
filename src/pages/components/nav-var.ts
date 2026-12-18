import { type Locator, type Page, expect } from '@playwright/test';
import { SignUpComponent } from './sign-up-component';
import { LoginComponent } from './login-component';
import { CartPage } from '../cart-page';
import { step } from '../../utils/step';
import { Logger } from '../../utils/logger';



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
        this.welcomeMessage = page.getByRole('link', { name: /Welcome .*/ });
    }


    //actions
    @step('Open Login Form')
    async clickLogin() {
        Logger.info('Opening the login form from the navigation bar');
        await this.loginLink.click();
        return new LoginComponent(this.page);
    }

    @step('Open Sign Up Form')
    async clickSignUp() {
        Logger.info('Opening the sign up form from the navigation bar');
        await this.signUpLink.click();
        return new SignUpComponent(this.page);
    }

    @step('Open Cart')
    async clickCart() {
        Logger.info('Opening the cart from the navigation bar');
        await this.cartLink.first().click();
        return new CartPage(this.page);
    }

    @step('Log Out')
    async clickLogout() {
        Logger.info('Logging out from the navigation bar');
        await this.logoutLink.click();
    }

    //assertions
    @step((username: string) => `Verify That User "${username}" Is Logged In`)
    async verifyThatTheUserIsLoggedIn(username: string) {
        Logger.info(`Verifying that user "${username}" is logged in`);
        await expect(this.welcomeMessage).toHaveText(`Welcome ${username}`);
    }

    @step('Verify That User Is Logged Out')
    async verifyThatTheUserIsLoggedOut() {
        Logger.info('Verifying that no user is logged in');
        await expect(this.loginLink).toBeVisible();
        await expect(this.signUpLink).toBeVisible();
    }
}
