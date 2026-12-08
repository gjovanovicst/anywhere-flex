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

## Content

- `src/pages/index.astro` — home page.
- `src/pages/docs/[...slug].astro` — the 69 utility pages, generated from `src/data/docs.ts`.
- `src/pages/docs/getting-started.astro`, `theming.astro`, `patterns/layouts.astro` — guides.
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
