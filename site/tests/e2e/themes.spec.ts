import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('theme builder controls, export and URL state', async ({ page, context }) => {
    test.setTimeout(60_000);
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('themes/');

    await page.locator('#tb-primary').evaluate((element: HTMLInputElement) => {
        element.value = '#ff0000';
        element.dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect(await page.locator('#tb-preview').evaluate((element) => element.style.getPropertyValue('--tb-primary'))).toBe('#ff0000');
    expect(await page.locator('#tb-output').textContent()).toContain('#ff0000');

    await page.locator('#tb-radius').evaluate((element: HTMLInputElement) => {
        element.value = '16';
        element.dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect(await page.locator('#tb-preview').evaluate((element) => element.style.getPropertyValue('--tb-radius'))).toBe('16px');

    await page.locator('#tb-font').selectOption('serif');
    expect(await page.locator('#tb-preview').evaluate((element) => element.style.getPropertyValue('--tb-font'))).toContain('Georgia');

    await page.locator('[data-tb-mode="dark"]').click();
    await expect(page.locator('#tb-preview')).toHaveAttribute('data-mode', 'dark');
    await expect(page.locator('[data-tb-mode="dark"]')).toHaveAttribute('aria-pressed', 'true');

    await page.locator('[data-tb-copy]').focus();
    await page.keyboard.press('Enter');
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toContain('--primary-color: #ff0000');

    await page.locator('[data-tb-reset]').focus();
    await page.keyboard.press('Enter');
    expect(await page.locator('#tb-preview').evaluate((element) => element.style.getPropertyValue('--tb-primary'))).toBe('#2563eb');

    await page.goto('themes/?primary=%23ff0000&radius=16&font=serif&mode=dark');
    expect(await page.locator('#tb-preview').evaluate((element) => element.style.getPropertyValue('--tb-primary'))).toBe('#ff0000');
    expect(await page.locator('#tb-preview').evaluate((element) => element.style.getPropertyValue('--tb-radius'))).toBe('16px');
    await expect(page.locator('#tb-preview')).toHaveAttribute('data-mode', 'dark');
});

test('theme presets and contrast checks', async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto('themes/');

    await expect(page.locator('[data-tb-preset]')).toHaveCount(5);
    await expect(page.locator('[data-tb-preset="any-blue"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-check="border"]')).toHaveAttribute('data-state', 'fail');

    await page.locator('[data-tb-preset="high-contrast"]').click();
    await expect(page.locator('[data-tb-preset="high-contrast"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-check="primary"]')).toHaveAttribute('data-state', 'pass');
    await expect(page.locator('[data-check="body"]')).toHaveAttribute('data-state', 'pass');
    await expect(page.locator('[data-check="border"]')).toHaveAttribute('data-state', 'pass');
    await expect(page.locator('#tb-contrast-summary')).toHaveText('All checks pass');

    await page.locator('[data-tb-preset="emerald"]').click();
    await expect(page.locator('[data-check="border"]')).toHaveAttribute('data-state', 'fail');
    await expect(page.locator('#tb-contrast-summary')).toContainText('contrast warning');

    await page.locator('#tb-primary').evaluate((element: HTMLInputElement) => {
        element.value = '#ff0000';
        element.dispatchEvent(new Event('input', { bubbles: true }));
    });
    await expect(page.locator('[data-tb-preset="emerald"]')).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('#tb-primary')).toHaveValue('#ff0000');

    await page.goto('themes/?preset=high-contrast');
    await expect(page.locator('[data-tb-preset="high-contrast"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-check="border"]')).toHaveAttribute('data-state', 'pass');
});

test('theme builder is keyboard operable', async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto('themes/');

    await page.locator('[data-tb-preset="high-contrast"]').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-tb-preset="high-contrast"]')).toHaveAttribute('aria-pressed', 'true');

    await page.locator('#tb-radius').focus();
    await page.keyboard.press('ArrowRight');
    expect(await page.locator('#tb-radius').inputValue()).toBe('1');

    await page.locator('[data-tb-mode="dark"]').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#tb-preview')).toHaveAttribute('data-mode', 'dark');
});

for (const theme of ['light', 'dark']) {
    test(`theme builder presets have no serious axe violations (${theme})`, async ({ page }) => {
        test.setTimeout(60_000);
        await page.goto(`themes/?theme=${theme}`);
        await page.locator('[data-tb-preset="emerald"]').click();
        const results = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
            .analyze();
        const blocking = results.violations.filter(
            (violation) => violation.impact === 'serious' || violation.impact === 'critical'
        );
        expect(blocking, JSON.stringify(blocking, null, 2)).toEqual([]);
    });
}
