import { test, generateUserCredentials } from '../../src/fixtures/test';

test.describe('Auth UI Tests', () => {
    test.beforeEach(async ({ homePage }) => {
        await homePage.navigateToHomePage();
    });
    test('UI-01 Sign up a new user @smoke @ui', async ({ homePage }) => {
        const user = generateUserCredentials();
        const signUp = await homePage.nav.clickSignUp();
        await signUp.signUpThenVerifySuccess(user);
    });

    test('UI-02 Log in with existing user @smoke @ui', async ({ homePage }) => {
        const user = generateUserCredentials();
        const signUp = await homePage.nav.clickSignUp();
        await signUp.signUpThenVerifySuccess(user);
        const login = await homePage.nav.clickLogin();
        await login.loginThenVerifySuccess(user);
    });


});