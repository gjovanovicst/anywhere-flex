import { test, expect } from '@playwright/test';

const toMilliseconds = (value: string) => {
    const number = Number.parseFloat(value);
    return value.trim().endsWith('ms') ? number : number * 1000;
};

test('reduced motion collapses utility durations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });

    await page.goto('docs/animations/overview/');
    const animationDuration = await page
        .locator('.demo-stage .fadein')
        .first()
        .evaluate((element) => getComputedStyle(element).animationDuration);
    expect(toMilliseconds(animationDuration)).toBeLessThanOrEqual(0.01);

    await page.goto('docs/transitions/property/');
    const transitionDuration = await page
        .locator('.demo-stage .transition-colors')
        .first()
        .evaluate((element) => getComputedStyle(element).transitionDuration);
    expect(toMilliseconds(transitionDuration.split(',')[0])).toBeLessThanOrEqual(0.01);
});
