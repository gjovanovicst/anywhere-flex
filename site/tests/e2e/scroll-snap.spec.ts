import { test, expect } from '@playwright/test';

test('scroll-snap utilities apply to containers and children', async ({ page }) => {
    await page.goto('docs/interactivity/scroll-snap/');

    const horizontal = page.locator('.demo-stage .snap-x').first();
    expect(await horizontal.evaluate((element) => getComputedStyle(element).scrollSnapType)).toBe('x mandatory');

    const vertical = page.locator('.demo-stage .snap-y').first();
    expect(await vertical.evaluate((element) => getComputedStyle(element).scrollSnapType)).toBe('y mandatory');

    const start = page.locator('.demo-stage .snap-start').first();
    expect(await start.evaluate((element) => getComputedStyle(element).scrollSnapAlign)).toBe('start');

    const always = page.locator('.demo-stage .snap-always').first();
    expect(await always.evaluate((element) => getComputedStyle(element).scrollSnapStop)).toBe('always');
});
