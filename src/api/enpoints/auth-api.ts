import { ENDPOINTS } from './endpoints';
import type { APIRequestContext } from '@playwright/test';
import { encodePassword } from '../../utils/api-utils';
import { APIError, toResult, UserCredentials } from '../models';
import { step } from '../../utils/step';
import { Logger } from '../../utils/logger';


export class AuthApi {
    constructor(private request: APIRequestContext) { }

    private static payloadCredentials(credentials: UserCredentials) {
        return {
            username: credentials.username,
            password: encodePassword(credentials.password)
        };
    }

    // Method to sign up a user
    @step((credentials: UserCredentials) => `Sign Up User "${credentials.username}" via API`)
    async signUp(credentials: UserCredentials) {
        Logger.info(`Signing up user "${credentials.username}" via API`);
        Logger.debug(`Sending sign-up request to ${ENDPOINTS.signup}`, { username: credentials.username });
        return toResult<string | APIError>(
            await this.request.post(ENDPOINTS.signup, {
                data: AuthApi.payloadCredentials(credentials)
            })
        )
    }


    //Method to log in a user
    @step((credentials: UserCredentials) => `Log In User "${credentials.username}" via API`)
    async login(credentials: UserCredentials) {
        Logger.info(`Logging in as user "${credentials.username}" via API`);
        Logger.debug(`Sending login request to ${ENDPOINTS.login}`, { username: credentials.username });
        return toResult<string | APIError>(
            await this.request.post(ENDPOINTS.login, {
                data: AuthApi.payloadCredentials(credentials)
            })
        );
    }


    //Method for extract token
    @step('Extract Auth Token from Response')
    extractToken(responseBody: string): string {
        //"Auth_token: blablbalbbla"
        Logger.debug('Extracting auth token from response body');
        if (!responseBody.startsWith('Auth_token: ')) {
            Logger.error('Login response does not contain an auth token prefix');
            throw new Error('Invalid response format');
        }
        return responseBody.slice('Auth_token: '.length);
    }

}