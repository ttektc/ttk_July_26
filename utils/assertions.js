import { expect } from '@playwright/test';

export async function expectUrl(page, url) {
    await expect(page).toHaveURL(url);
}

export async function expectErrorMessage(locator, message) {
    await expect(locator).toHaveText(message);
}
