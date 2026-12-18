import { expect } from '@playwright/test';
import type { APIResult } from '../models';
import { error } from 'node:console';

export class ResponseVerifiers {
    static async verifySuccess(result: APIResult<any>) {
        await expect(result.response).toBe(true);
    }

    static async verifyResponseBody(result: APIResult<any>, expectedBody: any) {
        expect(result.body).toEqual(expectedBody);
    }

    static async verifyFailure(result: APIResult<any>, errorMessage: string) {
        await ResponseVerifiers.verifyResponseBody(result, { errorMessage: errorMessage });
    }

}