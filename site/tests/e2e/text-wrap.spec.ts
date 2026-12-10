import { test, expect } from '@playwright/test';

test('text-wrap utilities map to the computed property', async ({ page }) => {
    await page.goto('docs/typography/text-wrap/');

    const values = await page.locator('.demo-stage [class*="text-wrap-"]').evaluateAll((elements) =>
        elements.map((element) => ({
            className: [...element.classList].find((name) => name.startsWith('text-wrap-')),
            value: getComputedStyle(element).textWrap,
        }))
    );

    expect(values).toEqual(
        expect.arrayContaining([
            { className: 'text-wrap-balance', value: 'balance' },
            { className: 'text-wrap-pretty', value: 'pretty' },
            { className: 'text-wrap-nowrap', value: 'nowrap' },
        ])
    );
});
