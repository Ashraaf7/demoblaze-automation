import { type Locator, type Page, expect } from '@playwright/test';
import { NavBar } from './nav-var';
import { UserCredentials } from '../../api/models';
import { acceptDialog } from '../../utils/dialog';


export class SignUpComponent {
    //locators 
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly signUpButton: Locator;

    //variables 
    private readonly page: Page;
    private readonly nav: NavBar;

    //constructor 
    constructor(page: Page) {
        this.page = page;
        this.nav = new NavBar(page);
        this.usernameInput = page.locator('#sign-username');
        this.passwordInput = page.locator('#sign-password');
        this.signUpButton = page.getByRole('button', { name: 'Sign up' });
    }

    async signUpThenVerifySuccess(credentials: UserCredentials) {
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        const dialogMessage = await acceptDialog(this.page, async () => {
            await this.signUpButton.click();
        });
        expect(dialogMessage).toContain('Sign up successful');
    }


    async verifySignUpFailure(credentials: UserCredentials) {
        await this.usernameInput.fill(credentials.username);
        await this.passwordInput.fill(credentials.password);
        const dialogMessage = await acceptDialog(this.page, async () => {
            await this.signUpButton.click();
        });
        expect(dialogMessage).toContain('This user already exist.');
    }
}