---
name: anywhere-flex-qa
description: Use when verifying the AnywhereFlex documentation site: builds, link checks, base-path deploy, accessibility, dark mode and responsive layout.
---

# AnywhereFlex QA

## Automated checks

```bash
npm run build-site
npm run check:docs
```

`build-site` prints the number of HTML files, docs pages and sitemap URLs. `check-docs` validates:

- 90 content pages / 85 docs routes / 91 HTML files (including 404);
- 90 sitemap URLs and 89 search entries;
- title, description, canonical and `h1` on every non-404 page;
- internal links and CSS assets (including the font);
- no placeholder, old-package or competitor-brand strings;
- every class in a demo exists in the compiled CSS.

## Regression tests

```bash
npm run test:css       # compiled utility assertions
npm run test:snapshot  # class-list snapshot
npm run test:e2e
npm run test:lighthouse
```

The Playwright tests start `astro preview` on port 4322 and check the five 1.2.0 pages plus the patterns guide at desktop and mobile widths. The same suite runs axe with the WCAG 2.1 A/AA tags and fails on serious or critical violations. The full route sweep covers the home page, all 85 documentation routes and the playground/cheatsheet/examples/themes at desktop width in both light and dark themes. The text-color reference intentionally renders low-contrast utilities, so its `color-contrast` rule is the only documented exception. A forced-colors audit checks the home page, gap page and patterns guide for visible boundaries and focus outlines. Visual regression snapshots for home, gap, patterns, playground, cheatsheet, examples and themes live in `site/tests/e2e/__screenshots__/visual.spec.ts/`; they use a fixed locale/timezone and a 0.02 pixel ratio, and baselines are generated on Linux. Update them intentionally with `npx playwright test visual.spec.ts --update-snapshots` in the same environment. Lighthouse audits the home page and two content pages; accessibility/SEO/performance are blocking and best practices are a warning. Update the class snapshot with `npm run snapshot:update` only after an intentional class change.

## Example templates

The `examples/` directory contains four standalone starters. CI builds every template with `npm install --no-package-lock --ignore-scripts` and `npm run build`:

```bash
cd examples/vite-vanilla && npm install --no-package-lock --ignore-scripts && npm run build
```

Run `npm run test:links` to check every StackBlitz and CodeSandbox URL referenced from the docs and examples. A missing hosted link is a CI failure; a 403/429 warning means the sandbox is rate-limiting.

## Production base path

```bash
PUBLIC_BASE_PATH=/anywhere-flex/ npm run build-site
```

Serve the output with a nested path and confirm CSS, font, search index and internal links load.

## Manual pass

- 1440 px: home, a utility page with a table, a palette page, Installation, Theming.
- 500 px: header, mobile sidebar scroll, active item, code blocks and tables.
- Light and dark themes.
- Search: `⌘K`/`Ctrl+K`, type `justify`, open a result.
- Preview/Code tabs and copy buttons.
- Old hash route redirect (for example `/#/setup`).
- Legacy `/docs/migration/` is intentionally gone; `/#/migration` redirects to Getting Started.

## Accessibility

- Keyboard-only walk through header, sidebar, search, demos and pager.
- One `h1`, logical heading order.
- Focus visible on all controls.
- No horizontal page scroll at 360–390 px.
- `prefers-reduced-motion` respected.
