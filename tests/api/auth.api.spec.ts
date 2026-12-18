import { test, generateUserCredentials, ResponseVerifiers } from '../../src/fixtures/test';




test.describe('Auth API Tests', () => {
    test('API-01 Sign up user @smoke @api', async ({ authApi }) => {
        const user = generateUserCredentials();
        const response = await authApi.signUp(user);
        ResponseVerifiers.verifyResponseBody(response, '');
    });

    test('API-02 Sign up with existing user @smoke @api', async ({ authApi, registeredUser }) => {
        const response = await authApi.signUp(registeredUser);
        await ResponseVerifiers.verifyFailure(response, 'This user already exist.')
    });

    test('API-03 Sign in user @smoke @api', async ({ authApi, registeredUser }) => {
        const response = await authApi.login(registeredUser);
        const token = await authApi.extractToken(response.body as string);
        ResponseVerifiers.verifyResponseBody(response, `Auth_token: ${token}`);
    });

    test('API-04 Sign in with invalid user @api', async ({ authApi, registeredUser }) => {
        const response = await authApi.login({ ...registeredUser, password: 'invalidPassword' });
        await ResponseVerifiers.verifyFailure(response, 'Wrong password.');
    });
});