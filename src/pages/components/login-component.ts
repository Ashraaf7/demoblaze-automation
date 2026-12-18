import { type Locator, type Page, expect } from '@playwright/test';
import { acceptDialog } from '../../utils/dialog';
import { UserCredentials } from '../../api/models';
import { NavBar } from './nav-var';
import { step } from '../../utils/step';
import { Logger } from '../../utils/logger';
export class LoginComponent {
    //locators 
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    //variables 
    private readonly page: Page;
    readonly nav: NavBar;

    //constructor 
    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.usernameInput = page.locator('#loginusername');
        this.passwordInput = page.locator('#loginpassword');
        this.loginButton = page.getByRole('button', { name: 'Log in' });
    }

    @step((credentials: UserCredentials) => `Log In as User "${credentials.username}"`)
    async loginThenVerifySuccess(credentials: UserCredentials) {
        Logger.info(`Logging in as user "${credentials.username}"`);
        Logger.debug('Filling in the login form');
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        Logger.debug('Submitting the login form');
        await this.loginButton.click();
        await this.nav.verifyThatTheUserIsLoggedIn(credentials.username);
    }

    @step((credentials: UserCredentials) => `Verify Login Fails With Wrong Password for User "${credentials.username}"`)
    async verifyLoginWithWrongPassword(credentials: UserCredentials) {
        Logger.info(`Verifying that login fails with a wrong password for user "${credentials.username}"`);
        Logger.debug('Filling in the login form');
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        Logger.debug('Submitting the login form');
        const dialogMessage = await acceptDialog(this.page, async () => {
            await this.loginButton.click();
        });
        expect(dialogMessage).toContain('Wrong password.');
    }

    @step((credentials: UserCredentials) => `Verify Login Fails for Non-existent User "${credentials.username}"`)
    async verifyLoginWithNonExistentUser(credentials: UserCredentials) {
        Logger.info(`Verifying that login fails for non-existent user "${credentials.username}"`);
        Logger.debug('Filling in the login form');
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        Logger.debug('Submitting the login form');
        const dialogMessage = await acceptDialog(this.page, async () => {
            await this.loginButton.click();
        });
        expect(dialogMessage).toContain('User does not exist.');
    }
}