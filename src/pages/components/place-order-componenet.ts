import { type Locator, type Page, expect } from '@playwright/test';
import { NavBar } from './nav-var';
import { acceptDialog } from '../../utils/dialog';
import type { PlaceOrder } from '../../api/models';
import { ConfirmationComponent } from './confirmation-component';
import { step } from '../../utils/step';
import { Logger } from '../../utils/logger';

export class PlaceOrderComponent {
    //locators 
    private readonly placeOrderModal: Locator;
    private readonly nameInput: Locator;
    private readonly countryInput: Locator;
    private readonly cityInput: Locator;
    private readonly creditCardInput: Locator;
    private readonly monthInput: Locator;
    private readonly yearInput: Locator;
    private readonly purchaseButton: Locator;

    //variables 
    private readonly page: Page;
     readonly navBar: NavBar;

    //constructor 
    constructor(page: Page) {
        this.page = page;
        this.navBar = new NavBar(page);
        this.placeOrderModal = page.locator('#orderModal');
        this.nameInput = this.placeOrderModal.getByLabel('Name');
        this.countryInput = this.placeOrderModal.getByLabel('Country');
        this.cityInput = this.placeOrderModal.getByLabel('City');
        this.creditCardInput = this.placeOrderModal.getByLabel('Credit card');
        this.monthInput = this.placeOrderModal.getByLabel('Month');
        this.yearInput = this.placeOrderModal.getByLabel('Year');
        this.purchaseButton = this.placeOrderModal.getByRole('button', { name: 'Purchase' });
    }
    //actions
    @step((placeOrderModel: PlaceOrder) => `Complete Order for "${placeOrderModel.name}"`)
    async completeOrder(placeOrderModel: PlaceOrder) {
        Logger.info(`Completing the order for "${placeOrderModel.name}" in ${placeOrderModel.city}, ${placeOrderModel.country}`);
        Logger.debug('Filling in the place order form');
        await this.nameInput.fill(placeOrderModel.name);
        await this.countryInput.fill(placeOrderModel.country);
        await this.cityInput.fill(placeOrderModel.city);
        await this.creditCardInput.fill(placeOrderModel.creditCard);
        await this.monthInput.fill(placeOrderModel.month);
        await this.yearInput.fill(placeOrderModel.year);
        Logger.debug('Submitting the place order form');
        await this.purchaseButton.click();
        return new ConfirmationComponent(this.page);
    }


    //assertions
    @step('Verify Order Fails Without Required Details')
    async verifyOrderFailure() {
        Logger.info('Verifying that the order fails without the required details');
        const dialog = await acceptDialog(this.page, () => this.purchaseButton.click());
        expect(dialog).toBe('Please fill out Name and Creditcard.');
    }
}