import { test, expect } from '@playwright/test';

test('playground applies classes, viewport, theme and URL state', async ({ page, context }) => {
    test.setTimeout(60_000);
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('playground/');

    const firstClass = page.locator('.pgo-class').first();
    const className = (await firstClass.textContent())?.trim() ?? '';
    expect(className.length).toBeGreaterThan(0);

    await firstClass.click();
    await expect(firstClass).toHaveAttribute('aria-pressed', 'true');
    expect(await page.locator('#pgo-preview').getAttribute('class')).toContain(className);
    expect(await page.locator('#pgo-output').textContent()).toContain(className);
    await expect(page).toHaveURL(/classes=/);

    await page.locator('[data-viewport="390"]').click();
    expect(await page.locator('#pgo-canvas').evaluate((element) => (element as HTMLElement).style.width)).toBe('390px');

    await page.locator('[data-theme-choice="dark"]').click();
    await expect(page.locator('#pgo-canvas')).toHaveAttribute('data-theme', 'dark');

    await page.locator('[data-pgo-copy]').click();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).toContain(className);

    await page.locator('[data-pgo-reset]').click();
    await expect(page.locator('#pgo-preview')).not.toHaveClass(new RegExp(`(^|\\s)${className}(\\s|$)`));

    await page.goto('playground/?classes=flex,gap-2&viewport=390&theme=dark');
    await expect(page.locator('#pgo-canvas')).toHaveAttribute('data-theme', 'dark');
    expect(await page.locator('#pgo-canvas').evaluate((element) => (element as HTMLElement).style.width)).toBe('390px');
    expect(await page.locator('#pgo-preview').getAttribute('class')).toContain('flex');
    expect(await page.locator('#pgo-preview').getAttribute('class')).toContain('gap-2');
});

test('playground presets and deep links populate content and classes', async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto('playground/');

    await page.locator('[data-preset="dashboard"]').click();
    await expect(page.locator('[data-preset="dashboard"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#pgo-preview')).toContainText('All systems operational');
    expect(await page.locator('#pgo-preview').getAttribute('class')).toContain('flex-column');
    await expect(page).toHaveURL(/preset=dashboard/);

    await page.goto('playground/?preset=auth');
    await expect(page.locator('#pgo-preview')).toContainText('Sign in to Northwind');
    expect(await page.locator('#pgo-preview').getAttribute('class')).toContain('w-20rem');
    await expect(page.locator('[data-preset="auth"]')).toHaveAttribute('aria-pressed', 'true');

    await page.locator('[data-pgo-reset]').click();
    await expect(page.locator('#pgo-preview')).toContainText('A layout you can copy');
    await expect(page).not.toHaveURL(/preset=/);
});
