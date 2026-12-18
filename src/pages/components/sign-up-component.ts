import { type Locator, type Page, expect } from '@playwright/test';
import { NavBar } from './nav-var';
import { UserCredentials } from '../../api/models';
import { acceptDialog } from '../../utils/dialog';
import { step } from '../../utils/step';
import { Logger } from '../../utils/logger';


export class SignUpComponent {
    //locators 
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly signUpButton: Locator;

    //variables 
    private readonly page: Page;
     readonly nav: NavBar;

    //constructor 
    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.usernameInput = page.locator('#sign-username');
        this.passwordInput = page.locator('#sign-password');
        this.signUpButton = page.getByRole('button', { name: 'Sign up' });
    }

    @step((credentials: UserCredentials) => `Sign Up as User "${credentials.username}"`)
    async signUpThenVerifySuccess(credentials: UserCredentials) {
        Logger.info(`Signing up as user "${credentials.username}"`);
        Logger.debug('Filling in the sign up form');
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        Logger.debug('Submitting the sign up form');
        const dialogMessage = await acceptDialog(this.page, async () => {
            await this.signUpButton.click();
        });
        expect(dialogMessage).toContain('Sign up successful');
    }


    @step((credentials: UserCredentials) => `Verify Sign Up Fails for Existing User "${credentials.username}"`)
    async verifySignUpFailure(credentials: UserCredentials) {
        Logger.info(`Verifying that sign up fails for existing user "${credentials.username}"`);
        Logger.debug('Filling in the sign up form');
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        Logger.debug('Submitting the sign up form');
        const dialogMessage = await acceptDialog(this.page, async () => {
            await this.signUpButton.click();
        });
        expect(dialogMessage).toContain('This user already exist.');
    }
}