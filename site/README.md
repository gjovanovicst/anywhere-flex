# AnywhereFlex documentation site

The public documentation site for AnywhereFlex. It is a static Astro site, designed to deploy to GitHub Pages under `/anywhere-flex/`.

## Development

From this folder:

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:4321`.

## Build

```bash
npm run build
```

`build` cleans `dist`, copies the current library CSS from the repository root when available, builds the Astro site, and runs `scripts/check-docs.mjs`.

To simulate the GitHub Pages URL locally:

```bash
PUBLIC_BASE_PATH=/anywhere-flex/ npm run build
```

The output is written to `dist/`.

## Tests

```bash
npx playwright install chromium
npm run test:e2e
```

The Playwright suite builds on the production-base output, starts `astro preview` on port 4322, and checks the five 1.2.0 utility pages plus the patterns guide at desktop and mobile widths. It also runs axe with the WCAG 2.1 A/AA tags and fails on serious or critical violations. The full route sweep covers the home page, all 85 documentation routes and the playground/cheatsheet/examples/themes at desktop width in both light and dark themes; the text-color reference deliberately shows low-contrast utilities and is the only documented color-contrast exception. A forced-colors audit checks the home page, gap page and patterns guide at desktop and mobile widths. Override the URL with `PLAYWRIGHT_BASE_URL` when needed.

Visual regression snapshots cover the home page, gap page, patterns guide, playground, cheatsheet, examples and themes at desktop and mobile widths. They use `maxDiffPixelRatio: 0.02`, a fixed locale/timezone and disabled animations. Baselines live in `site/tests/e2e/__screenshots__/visual.spec.ts/` and are generated on Linux; update them intentionally with `npx playwright test visual.spec.ts --update-snapshots` in the same environment. Failed diffs are uploaded as the `playwright-results` CI artifact.

Lighthouse uses `scripts/serve-dist.mjs` to serve the same production-base output:

```bash
npm run test:lighthouse
```

Accessibility, SEO and performance fail below 0.95 / 0.95 / 0.80; best practices are a warning. The HTML/JSON reports are written to `.lighthouseci/`.

The compiled class-list snapshot is checked from the repository root:

```bash
npm run test:snapshot
```

## Content

- `src/pages/index.astro` — home page.
- `src/pages/docs/[...slug].astro` — the 77 utility pages, generated from `src/data/docs.ts`.
- `src/pages/docs/getting-started.astro`, `theming.astro`, `patterns/layouts.astro` — guides.
- `src/pages/playground.astro`, `cheatsheet.astro`, `examples.astro` — interactive playground, generated class reference and starter examples.
- `src/pages/llms.txt.ts`, `llms-full.txt.ts` — machine-readable documentation for AI tools.
- `src/data/docs.ts` — page metadata, classes and demos.
- `src/data/utilities.generated.json` — class metadata extracted from the compiled library CSS.
- `src/data/redirects.ts` — old hash routes mapped to the new static URLs.

The utility manifest is generated from the repository root:

```bash
npm run build-lib
node site/scripts/build-utilities.mjs
```

## Deployment

`.github/workflows/pages.yml` builds the site and deploys `site/dist` to GitHub Pages. Set the repository Pages source to **GitHub Actions**.

The production base path is controlled by `PUBLIC_BASE_PATH`. If the site moves to a custom domain or a user page, change it to `/`.
