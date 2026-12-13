import { test, expect } from '@playwright/test';
import fs from 'node:fs/promises';

test('cheatsheet filters by class, group and empty state', async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto('cheatsheet/');

    const rows = page.locator('#cheat-body tr');
    expect(await rows.count()).toBe(4996);
    await expect(page.locator('#cheat-count')).toHaveText('4996 of 4996');

    await page.locator('#cheat-search').fill('gap-2');
    const visible = page.locator('#cheat-body tr:visible');
    expect(await visible.count()).toBeGreaterThan(0);
    expect(await visible.count()).toBeLessThan(4996);
    expect(await visible.first().textContent()).toContain('gap-2');

    await page.locator('#cheat-search').fill('');
    await page.locator('#cheat-group').selectOption({ label: 'Spacing' });
    expect(await page.locator('#cheat-body tr:visible').count()).toBeGreaterThan(0);
    expect(await page.locator('#cheat-body tr:visible').first().getAttribute('data-group')).toBe('Spacing');

    await page.locator('#cheat-group').selectOption({ label: 'All groups' });
    await page.locator('#cheat-search').fill('does-not-exist');
    await expect(page.locator('#cheat-count')).toHaveText('0 of 4996');
    expect(await page.locator('#cheat-body tr:visible').count()).toBe(0);
});

test('cheatsheet exports filtered CSV and full JSON', async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto('cheatsheet/');
    await page.locator('#cheat-search').fill('gap-2');

    const csvDownloadPromise = page.waitForEvent('download');
    await page.locator('[data-cheat-csv]').click();
    const csvDownload = await csvDownloadPromise;
    expect(csvDownload.suggestedFilename()).toMatch(/^anywhere-flex-cheatsheet-.+-filtered\.csv$/);
    const csv = await fs.readFile(await csvDownload.path(), 'utf8');
    expect(csv.split('\n').filter(Boolean).length).toBeGreaterThan(1);
    expect(csv).toContain('gap-2');

    await page.locator('#cheat-search').fill('');
    const jsonDownloadPromise = page.waitForEvent('download');
    await page.locator('[data-cheat-json]').click();
    const jsonDownload = await jsonDownloadPromise;
    expect(jsonDownload.suggestedFilename()).toMatch(/^anywhere-flex-cheatsheet-.+-full\.json$/);
    const json = JSON.parse(await fs.readFile(await jsonDownload.path(), 'utf8'));
    expect(json.total).toBe(4996);
    expect(json.classes).toHaveLength(4996);
});
