import { test, expect } from '@playwright/test';

test('a focusable screen-reader link becomes visible on focus', async ({ page }) => {
    await page.goto('docs/interactivity/screen-reader/');

    const link = page.locator('.demo-stage .sr-only-focusable').first();
    expect(await link.evaluate((element) => getComputedStyle(element).clipPath)).toBe('inset(50%)');

    await link.focus();
    expect(await link.evaluate((element) => getComputedStyle(element).clipPath)).toBe('none');
    await expect(link).toBeVisible();

    const hidden = page.locator('.demo-stage .hidden.sr-only-focusable').first();
    await expect(hidden).toBeHidden();
    expect(await hidden.evaluate((element) => getComputedStyle(element).display)).toBe('none');
});
