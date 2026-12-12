import { test, expect } from '@playwright/test';

test('subgrid utilities expose a grid with subgrid tracks', async ({ page }) => {
    await page.goto('docs/grid/subgrid/');

    const columns = page.locator('.demo-stage .grid-cols-subgrid').first();
    expect(await columns.evaluate((element) => getComputedStyle(element).display)).toBe('grid');
    expect(await columns.evaluate((element) => getComputedStyle(element).gridTemplateColumns)).toContain('subgrid');

    const rows = page.locator('.demo-stage .grid-rows-subgrid').first();
    expect(await rows.evaluate((element) => getComputedStyle(element).display)).toBe('grid');
    expect(await rows.evaluate((element) => getComputedStyle(element).gridTemplateRows)).toContain('subgrid');
});
