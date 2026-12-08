import { test, expect } from '@playwright/test';

const pages = [
    'docs/spacing/gap/',
    'docs/sizing/aspect-ratio/',
    'docs/sizing/object-fit/',
    'docs/typography/line-clamp/',
    'docs/layout/logical-properties/',
    'docs/patterns/layouts/',
];

for (const path of pages) {
    test(`${path} renders without overflow or console errors`, async ({ page }) => {
        const consoleErrors: string[] = [];
        const pageErrors: string[] = [];
        page.on('console', (message) => {
            if (message.type() === 'error') consoleErrors.push(message.text());
        });
        page.on('pageerror', (error) => pageErrors.push(error.message));

        const response = await page.goto(path, { waitUntil: 'networkidle' });
        expect(response?.status()).toBe(200);
        await expect(page.locator('h1')).toBeVisible();
        expect(await page.locator('figure.demo').count()).toBeGreaterThan(0);

        const overflow = await page.evaluate(
            () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow).toBeLessThanOrEqual(1);
        expect(consoleErrors).toEqual([]);
        expect(pageErrors).toEqual([]);
    });
}

test('dark theme renders the gap page', async ({ page }) => {
    await page.goto('docs/spacing/gap/?theme=dark', { waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('figure.demo').first()).toBeVisible();
});
