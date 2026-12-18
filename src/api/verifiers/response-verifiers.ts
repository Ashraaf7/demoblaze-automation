import { expect } from '@playwright/test';
import type { APIResult } from '../models';
import { error } from 'node:console';
import { step } from '../../utils/step';
import { Logger } from '../../utils/logger';

export class ResponseVerifiers {
    @step('Verify API Response Is Successful')
    static async verifySuccess(result: APIResult<any>) {
        Logger.info('Verifying that the API response is successful');
        await expect(result.response).toBe(true);
    }

    @step('Verify API Response Body')
    static async verifyResponseBody(result: APIResult<any>, expectedBody: any) {
        Logger.info('Verifying the API response body');
        Logger.debug('Comparing response body with expected body', { expectedBody });
        expect(result.body).toEqual(expectedBody);
    }

    @step((_result: APIResult<any>, errorMessage: string) => `Verify API Failure With Error "${errorMessage}"`)
    static async verifyFailure(result: APIResult<any>, errorMessage: string) {
        Logger.info(`Verifying that the API failed with error "${errorMessage}"`);
        await ResponseVerifiers.verifyResponseBody(result, { errorMessage: errorMessage });
    }

}