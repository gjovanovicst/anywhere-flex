import { test, expect } from '@playwright/test';

test('focus rings use the documented outline and offset', async ({ page }) => {
    await page.goto('docs/interactivity/focus-ring/');

    const ring = page.locator('.demo-stage button.focus-ring').first();
    await ring.focus();
    expect(await ring.evaluate((element) => getComputedStyle(element).outlineWidth)).toBe('2px');
    expect(await ring.evaluate((element) => getComputedStyle(element).outlineOffset)).toBe('2px');

    const inset = page.locator('.demo-stage button.focus-ring-inset').first();
    await inset.focus();
    expect(await inset.evaluate((element) => getComputedStyle(element).outlineOffset)).toBe('-2px');

    const optOut = page.locator('.demo-stage button.focus-ring-none').first();
    await optOut.focus();
    expect(await optOut.evaluate((element) => getComputedStyle(element).outlineStyle)).toBe('none');
});
