import { type Page } from '@playwright/test';


export async function acceptDialog(page: Page, action: () => Promise<void>) {
    const dialogPromise = page.waitForEvent('dialog');
    page.once('dialog', async (dialog) => {
        await dialog.accept();
    });
    await action();
    const dialog = await dialogPromise;
    return dialog.message();
}
