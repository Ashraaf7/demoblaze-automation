export function encodePassword(password: string): string {
    return Buffer.from(password).toString('base64');
}

