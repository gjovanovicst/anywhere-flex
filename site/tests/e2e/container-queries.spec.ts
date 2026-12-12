import { test, expect } from '@playwright/test';

test('container variants respond to the container width', async ({ page }) => {
    await page.goto('docs/grid/container-queries/');

    const narrow = page.locator('.demo-stage .container-type-inline-size').nth(0);
    const wide = page.locator('.demo-stage .container-type-inline-size').nth(1);
    expect(await narrow.evaluate((element) => getComputedStyle(element).containerType)).toBe('inline-size');
    expect(await wide.evaluate((element) => getComputedStyle(element).containerName)).toBe('card');

    const narrowLayout = page.locator('.demo-stage .cq-sm\\:flex-row').nth(0);
    const wideLayout = page.locator('.demo-stage .cq-sm\\:flex-row').nth(1);
    expect(await narrowLayout.evaluate((element) => getComputedStyle(element).flexDirection)).toBe('column');
    expect(await wideLayout.evaluate((element) => getComputedStyle(element).flexDirection)).toBe('row');
});
