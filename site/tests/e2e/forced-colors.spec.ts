import { test, expect } from '@playwright/test';
import path from 'node:path';

const pages = [
    ['home', ''],
    ['gap', 'docs/spacing/gap/'],
    ['patterns', 'docs/patterns/layouts/'],
] as const;

for (const [name, route] of pages) {
    test(`${name} remains usable in forced-colors mode`, async ({ page }) => {
        await page.emulateMedia({ forcedColors: 'active' });
        await page.goto(route, { waitUntil: 'networkidle' });

        expect(await page.evaluate(() => matchMedia('(forced-colors: active)').matches)).toBe(true);

        const selectors = ['.site-header', '.search-pill', '.btn-primary'];
        if (route !== '') selectors.push('.demo');
        if (route === 'docs/spacing/gap/') selectors.push('.table-wrap');

        const controls = await page.evaluate((selectors: string[]) => {
            return selectors.map((selector) => {
                const element = document.querySelector(selector);
                if (!element) return { selector, missing: true };
                const style = getComputedStyle(element);
                const borderWidth = Math.max(
                    Number.parseFloat(style.borderTopWidth),
                    Number.parseFloat(style.borderRightWidth),
                    Number.parseFloat(style.borderBottomWidth),
                    Number.parseFloat(style.borderLeftWidth)
                );
                return {
                    selector,
                    missing: false,
                    borderWidth,
                    color: style.color,
                    backgroundColor: style.backgroundColor,
                    hasBoundary:
                        borderWidth > 0 || (style.backgroundColor !== 'rgba(0, 0, 0, 0)' && style.backgroundColor !== 'transparent'),
                };
            });
        }, selectors);

        for (const control of controls) {
            expect(control.missing, `${control.selector} is missing`).toBe(false);
            expect(control.hasBoundary, `${control.selector} must keep a visible boundary`).toBe(true);
            expect(control.color, `${control.selector} text must not be transparent`).not.toBe('rgba(0, 0, 0, 0)');
            expect(control.backgroundColor, `${control.selector} background must not be transparent`).not.toBe(
                'rgba(0, 0, 0, 0)'
            );
        }

        const toggle = page.locator('.theme-toggle');
        await toggle.focus();
        const outline = await toggle.evaluate((element) => {
            const style = getComputedStyle(element);
            return { style: style.outlineStyle, width: style.outlineWidth, color: style.outlineColor };
        });
        expect(outline.style, 'focus outline must remain visible').not.toBe('none');
        expect(Number.parseFloat(outline.width), 'focus outline must have width').toBeGreaterThan(0);
        expect(outline.color, 'focus outline must not be transparent').not.toBe('rgba(0, 0, 0, 0)');

        await page.screenshot({
            path: path.resolve(process.cwd(), '..', 'docs/redesign/screenshots', `forced-colors-${name}.png`),
            fullPage: false,
        });
    });
}
