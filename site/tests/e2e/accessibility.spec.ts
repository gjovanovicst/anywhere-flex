import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { docPages } from '../../src/data/docs';
import { guides, tools } from '../../src/data/llms';

const representativePages = [
    '',
    'docs/spacing/gap/',
    'docs/sizing/aspect-ratio/',
    'docs/sizing/object-fit/',
    'docs/typography/line-clamp/',
    'docs/layout/logical-properties/',
    'docs/patterns/layouts/',
];

const allRoutes = [
    '',
    ...guides.map((guide) => guide.url.replace(/^\//, '')),
    ...tools.map((tool) => tool.url.replace(/^\//, '')),
    ...docPages.map((page) => `docs/${page.slug}/`),
];

// The text-color reference intentionally renders low-contrast utilities.
// It is the only documented color-contrast exception in the all-route sweep.
const colorContrastExceptions = new Set(['docs/typography/text-color/']);

for (const path of representativePages) {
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

for (const theme of ['light', 'dark']) {
    test(`all documentation routes have no serious violations (${theme})`, async ({ page }, testInfo) => {
        test.skip(testInfo.project.name !== 'desktop', 'Full route sweep runs on desktop');
        test.setTimeout(600_000);

        const failures = [];
        for (const route of allRoutes) {
            const url = `${route}${route.includes('?') ? '&' : '?'}theme=${theme}`;
            await page.goto(url, { waitUntil: 'networkidle' });

            const results = await new AxeBuilder({ page })
                .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
                .analyze();

            for (const violation of results.violations) {
                if (violation.impact !== 'serious' && violation.impact !== 'critical') continue;
                if (violation.id === 'color-contrast' && colorContrastExceptions.has(route)) continue;
                failures.push({
                    route: route || '/',
                    id: violation.id,
                    impact: violation.impact,
                    help: violation.help,
                    nodes: violation.nodes.map((node) => node.target.join(' ')),
                });
            }
        }

        expect(failures, JSON.stringify(failures, null, 2)).toEqual([]);
    });
}
