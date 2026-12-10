import { test, expect } from '@playwright/test';

test('accent-color utilities apply to native controls', async ({ page }) => {
    await page.goto('docs/interactivity/accent-color/');

    const values = await page.locator('.demo-stage input[class*="accent-"]').evaluateAll((elements) =>
        elements.map((element) => ({
            className: [...element.classList].find((name) => name.startsWith('accent-')),
            value: getComputedStyle(element).accentColor,
        }))
    );

    const byClass = Object.fromEntries(values.map((entry) => [entry.className, entry.value]));
    expect(byClass['accent-auto']).toBe('auto');
    expect(byClass['accent-primary']).not.toBe('auto');
    expect(byClass['accent-current']).not.toBe('auto');
    expect(byClass['accent-transparent']).toBe('rgba(0, 0, 0, 0)');
});
