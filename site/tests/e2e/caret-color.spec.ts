import { test, expect } from '@playwright/test';

test('caret-color utilities apply to text fields', async ({ page }) => {
    await page.goto('docs/interactivity/caret-color/');

    const values = await page.locator('.demo-stage [class*="caret-"]').evaluateAll((elements) =>
        elements
            .filter((element) => element instanceof HTMLInputElement || element instanceof HTMLTextAreaElement)
            .map((element) => ({
                className: [...element.classList].find((name) => name.startsWith('caret-')),
                value: getComputedStyle(element).caretColor,
            }))
    );

    const byClass = Object.fromEntries(values.map((entry) => [entry.className, entry.value]));
    expect(byClass['caret-auto']).toBe(byClass['caret-current']);
    expect(byClass['caret-primary']).toBe('rgb(37, 99, 235)');
    expect(byClass['caret-current']).not.toBe('rgba(0, 0, 0, 0)');
    expect(byClass['caret-transparent']).toBe('rgba(0, 0, 0, 0)');
});
