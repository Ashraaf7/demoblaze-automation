import * as dotenv from 'dotenv';
import path from 'node:path';
import { existsSync } from 'node:fs';

const envFilePath = path.resolve(__dirname, '../../.env.qa');

if (existsSync(envFilePath)) {
    process.loadEnvFile(envFilePath);
}


function readValue(name: string) {
    const value = process.env[name]?.trim();
    if (!value) {
        throw new Error(`Environment variable ${name} is not set`);
    }
    return value;
}


export const env = {
    isCI: Boolean(readValue('CI')),
    baseUrl: readValue('BASE_URL'),
    apiURL: readValue('API_URL')
}