import { type Locator, type Page, expect } from '@playwright/test';
import { NavBar } from './nav-var';
import { acceptDialog } from '../../utils/dialog';
import type { PlaceOrder } from '../../api/models';
import { step } from '../../utils/step';
import { Logger } from '../../utils/logger';


export class ConfirmationComponent {
    //locators 
    private readonly confirmationModal: Locator;
    private readonly confirmationMessage: Locator;
    private readonly details: Locator;
    private readonly okButton: Locator;

    //variables 
    private readonly page: Page;
     readonly navBar: NavBar;

    //constructor 
    constructor(page: Page) {
        this.page = page;
        this.navBar = new NavBar(page);
        this.confirmationModal = page.locator('.sweet-alert');
        this.confirmationMessage = page.getByRole('heading', { name: 'Thank you for your purchase!' });
        this.details = this.confirmationModal.locator('p');
        this.okButton = page.getByRole('button', { name: 'OK' });
    }

    //actions
    @step('Click OK on Order Confirmation')
    async clickOkButton() {
        Logger.info('Closing the order confirmation');
        await this.okButton.click();
    }

    //assertions
    @step((order: PlaceOrder, amount: number) => `Verify Order Confirmation for "${order.name}" with Amount "${amount}"`)
    async verifyConfirmationDetails(order: PlaceOrder, amount: number) {
        Logger.info(`Verifying the order confirmation for "${order.name}" with amount "${amount}" USD`);
        await expect(this.confirmationModal).toBeVisible();
        await expect(this.confirmationMessage).toBeVisible();
        await expect(this.details).toContainText(`Amount: ${amount} USD`);
        await expect(this.details).toContainText(`Card Number: ${order.creditCard}`);
        await expect(this.details).toContainText(`Name: ${order.name}`);
    }
}