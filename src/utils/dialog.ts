import { type Page } from '@playwright/test';
import { Logger } from './logger';


export async function acceptDialog(page: Page, action: () => Promise<void>) {
    Logger.debug('Waiting for a dialog to be triggered and accepting it');
    const dialogPromise = page.waitForEvent('dialog');
    page.once('dialog', async (dialog) => {
        await dialog.accept();
    });
    await action();
    const dialog = await dialogPromise;
    const message = dialog.message();
    Logger.debug('Dialog accepted', { message });
    return message;
}
