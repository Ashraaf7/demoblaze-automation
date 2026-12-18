import { type Locator, type Page, expect } from '@playwright/test';
import { acceptDialog } from '../../utils/dialog';
import { UserCredentials } from '../../api/models';
import { NavBar } from './nav-var';
export class LoginComponent {
    //locators 
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    //variables 
    private readonly page: Page;
    private readonly nav: NavBar;

    //constructor 
    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.usernameInput = page.locator('#loginusername');
        this.passwordInput = page.locator('#loginpassword');
        this.loginButton = page.getByRole('button', { name: 'Log in' });
    }

    async loginThenVerifySuccess(credentials: UserCredentials) {
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        const dialogMessage = await acceptDialog(this.page, async () => {
            await this.loginButton.click();
        });
        expect(dialogMessage).toContain('Log in successful');
    }

    async verifyLoginWithWrongPassword(credentials: UserCredentials) {
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        const dialogMessage = await acceptDialog(this.page, async () => {
            await this.loginButton.click();
        });
        expect(dialogMessage).toContain('Wrong password.');
    }

    async verifyLoginWithNonExistentUser(credentials: UserCredentials) {
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        const dialogMessage = await acceptDialog(this.page, async () => {
            await this.loginButton.click();
        });
        expect(dialogMessage).toContain('User does not exist.');
    }
}