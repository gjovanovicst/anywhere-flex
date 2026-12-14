import { test, expect } from '@playwright/test';

const pages = [
    { name: 'home', path: '' },
    { name: 'gap', path: 'docs/spacing/gap/' },
    { name: 'patterns', path: 'docs/patterns/layouts/' },
    { name: 'playground', path: 'playground/' },
    { name: 'cheatsheet', path: 'cheatsheet/' },
    { name: 'examples', path: 'examples/' },
    { name: 'themes', path: 'themes/' },
] as const;

for (const { name, path } of pages) {
    test(`visual snapshot: ${name}`, async ({ page }, testInfo) => {
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await page.goto(`${path}?theme=light`, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        await page.addStyleTag({
            content: '*, *::before, *::after { animation: none !important; transition: none !important; }',
        });
        await page.waitForTimeout(250);

        await expect(page).toHaveScreenshot(`${name}-${testInfo.project.name}.png`, {
            fullPage: name !== 'cheatsheet',
            animations: 'disabled',
            caret: 'hide',
            mask: [page.locator('[data-screenshot-mask]')],
            maxDiffPixelRatio: 0.02,
            threshold: 0.2,
        });
    });
}
