import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pages = [
    '',
    'docs/spacing/gap/',
    'docs/sizing/aspect-ratio/',
    'docs/sizing/object-fit/',
    'docs/typography/line-clamp/',
    'docs/layout/logical-properties/',
    'docs/patterns/layouts/',
];

for (const path of pages) {
    test(`${path || '/'} has no serious accessibility violations`, async ({ page }) => {
        await page.goto(path, { waitUntil: 'networkidle' });

        const results = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
            .analyze();

        const blocking = results.violations.filter(
            (violation) => violation.impact === 'serious' || violation.impact === 'critical'
        );

        const report = blocking.map((violation) => ({
            id: violation.id,
            impact: violation.impact,
            help: violation.help,
            nodes: violation.nodes.map((node) => node.target.join(' ')),
        }));

        expect(report, JSON.stringify(report, null, 2)).toEqual([]);
    });
}
