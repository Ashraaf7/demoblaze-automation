import { env } from '../../src/config/env';
import { test, generateUserCredentials } from '../../src/fixtures/test';
import orderData from '../../test-data/order.json';

test.describe('E2E Tests', () => {

    test('E2E-01 Sign up and log in with a new user @integration', async ({ registeredUser, context, apiContext, authApi, homePage, cartPage, productPage }) => {
        const loginResponse = await authApi.login(registeredUser);
        const token = await authApi.extractToken(loginResponse.body as string);
        await context.addCookies([{ name: 'tokenp_', value: token, url: env.baseUrl }]);

        //Add a product to the cart
        await homePage.navigateToHomePage();
        await homePage.nav.verifyThatTheUserIsLoggedIn(registeredUser.username);
        await homePage.clickOnProductByTitle('Samsung galaxy s6');
        await productPage.addToCart();
        await productPage.navBar.clickCart();
        await cartPage.verifyCartTotal(360);

        const palceOrderComponent = await cartPage.placeOrder();
        const confirmationOrderComponent = await palceOrderComponent.completeOrder(orderData);
        await confirmationOrderComponent.verifyConfirmationDetails(orderData, 360);
    });
});