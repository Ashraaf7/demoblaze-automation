import { APIResponse } from "@playwright/test";
import { Logger } from "../utils/logger";

export interface UserCredentials {
    username: string;
    password: string;
}

export interface PlaceOrder {
    name: string;
    country: string;
    city: string;
    creditCard: string;
    month: string;
    year: string;
}

export interface APIResult<T> {
    response: APIResponse,
    body: T
}

export interface APIError {
    errorMessage: string;
}


export async function toResult<T>(response: APIResponse): Promise<APIResult<T>> {
    const isJson = response.headers()['content-type']?.includes('application/json');
    Logger.debug(`Parsing API response with status ${response.status()}`, { isJson });
    const body = isJson ? await response.json() : await response.text();
    return {
        response,
        body
    };

}