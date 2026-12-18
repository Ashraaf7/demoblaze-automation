import { test as base, expect, type APIRequestContext } from '@playwright/test';
import { AuthApi } from '../api/enpoints/auth-api';
import { ResponseVerifiers } from '../api/verifiers/response-verifiers';
import { HomePage } from '../pages/home-page';
import { ProductPage } from '../pages/product-page';
import { CartPage } from '../pages/cart-page';
import { env } from '../config/env';
import { type UserCredentials } from '../api/models';

export function generateUserCredentials(): UserCredentials {
    return {
        username: `automation_user_${Date.now()}`,
        password: `Test@111`
    }
}

interface Fixture {
    apiContext: APIRequestContext;
    authApi: AuthApi;
    homePage: HomePage;
    productPage: ProductPage;
    cartPage: CartPage;
    registeredUser: UserCredentials;
}

export const test = base.extend<Fixture>({
    apiContext: async ({ playwright }, use) => {
        const context = await playwright.request.newContext({
            baseURL: env.apiURL
        });
        await use(context); //test case exec 
        await context.dispose(); //cleanup after test case execution
    },
    authApi: async ({ apiContext }, use) => {
        await use(new AuthApi(apiContext));
    },
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },
    productPage: async ({ page }, use) => {
        await use(new ProductPage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new CartPage(page));
    },
    registeredUser: async ({ authApi }, use) => {
        const user = generateUserCredentials();
        await authApi.signUp(user);
        await use(user);
    }
});
export { expect, ResponseVerifiers };
