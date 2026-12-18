import { ENDPOINTS } from './endpoints';
import type { APIRequestContext } from '@playwright/test';
import { encodePassword } from '../../utils/api-utils';
import { APIError, toResult, UserCredentials } from '../models';


export class AuthApi {
    constructor(private request: APIRequestContext) { }

    private static payloadCredentials(credentials: UserCredentials) {
        return {
            username: credentials.username,
            password: encodePassword(credentials.password)
        };
    }

    // Method to sign up a user
    async signUp(credentials: UserCredentials) {
        return toResult<string | APIError>(
            await this.request.post(ENDPOINTS.signup, {
                data: AuthApi.payloadCredentials(credentials)
            })
        )
    }


    //Method to log in a user
    async login(credentials: UserCredentials) {
        return toResult<string | APIError>(
            await this.request.post(ENDPOINTS.login, {
                data: AuthApi.payloadCredentials(credentials)
            })
        );
    }


    //Method for extract token
    extractToken(responseBody: string): string {
        //"Auth_token: blablbalbbla"
        if (!responseBody.startsWith('Auth_token: ')) {
            throw new Error('Invalid response format');
        }
        return responseBody.slice('Auth_token: '.length);
    }

}