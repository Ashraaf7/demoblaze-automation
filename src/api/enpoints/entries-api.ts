import { ENDPOINTS } from './endpoints';
import type { APIRequestContext } from '@playwright/test';
import { encodePassword } from '../../utils/api-utils';
import { APIError, toResult, UserCredentials } from '../models';
import { step } from '../../utils/step';
import { Logger } from '../../utils/logger';


export class EntriesAPI {
    constructor(private request: APIRequestContext) { }



    // Method to get entries
    @step('Get Entries via API')
    async getEntries() {
        Logger.info('Fetching entries via API');
        Logger.debug(`Sending GET request to ${ENDPOINTS.entries}`);
        return toResult<string | APIError>(
            await this.request.get(ENDPOINTS.entries, {
            })
        )
    }



}