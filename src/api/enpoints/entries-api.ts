import { ENDPOINTS } from './endpoints';
import type { APIRequestContext } from '@playwright/test';
import { encodePassword } from '../../utils/api-utils';
import { APIError, toResult, UserCredentials } from '../models';


export class EntriesAPI {
    constructor(private request: APIRequestContext) { }



    // Method to sign up a user
    async getEntries() {
        return toResult<string | APIError>(
            await this.request.get(ENDPOINTS.entries, {
            })
        )
    }



}