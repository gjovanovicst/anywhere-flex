# AnywhereFlex

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![npm](https://img.shields.io/npm/v/@anywhere-ui/flex.svg)](https://www.npmjs.com/package/@anywhere-ui/flex)
[![CI](https://github.com/adaleks/anywhere-flex/actions/workflows/ci.yml/badge.svg)](https://github.com/adaleks/anywhere-flex/actions/workflows/ci.yml)
[![Documentation](https://img.shields.io/badge/docs-live-2563eb.svg)](https://adaleks.github.io/anywhere-flex/)

AnywhereFlex is a lightweight, framework-independent CSS utility framework for modern responsive interfaces. It provides flexbox, grid, spacing, sizing, typography, borders, effects and motion utilities driven by themeable CSS variables.

- **25 KB gzipped** for the full build
- **Zero runtime dependencies**
- **Responsive prefixes**: `sm:`, `md:`, `lg:`, `xl:`
- **Framework-independent**: works in Angular, React, Vue or plain HTML, with optional Anywhere UI integration
- **Theme-native**: driven by CSS variables; can reuse Anywhere UI color and surface tokens
- **Light, dark and system** documentation, with copy-ready examples

## Install

```bash
npm install @anywhere-ui/flex
```

Load the utilities and a theme:

```js
import '@anywhere-ui/flex/anywhere-flex.css';
import '@anywhere-ui/flex/themes/any-blue.css';
// Optional: activate with data-theme="dark"
import '@anywhere-ui/flex/themes/any-blue-dark.css';
```

Or use a CDN:

```html
<link rel="stylesheet" href="https://unpkg.com/@anywhere-ui/flex@1.9.0/anywhere-flex.min.css" />
<link rel="stylesheet" href="https://unpkg.com/@anywhere-ui/flex@1.9.0/themes/any-blue.css" />
<link rel="stylesheet" href="https://unpkg.com/@anywhere-ui/flex@1.9.0/themes/any-blue-dark.css" />
```

The package includes compiled CSS, the light/dark themes and the Sass source under `scss/`. Import the Sass entry to customize spacing, breakpoints or theme tokens.

## Quick example

```html
<section class="surface-card border-round shadow-2 p-4 md:p-5">
    <div class="flex flex-column md:flex-row align-items-start justify-content-between">
        <div class="text-4xl font-bold">$48,290</div>
        <span class="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 border-round">+12.4%</span>
    </div>
</section>
```

## Documentation

The public site covers 77 utility pages, installation, theming, accessibility, layout patterns, live demos, a playground, a generated cheatsheet and class tables:

**https://adaleks.github.io/anywhere-flex/**

Run the site locally:

```bash
npm run dev-site       # http://localhost:4321
npm run build-site     # production build + documentation checks
```

The site is an Astro 5 static build in [`site/`](site/). It uses the vendored CSS in `site/public/vendor`; refresh it from the library build with `npm run build-lib` and `node site/scripts/copy-vendor.mjs`.

## Library development

```bash
npm install
npm run build-lib
```

| Command | What it does |
| --- | --- |
| `npm run build-lib` | Compile the library CSS and themes into `dist/lib/` |
| `npm run dev-site` | Start the Astro documentation site |
| `npm run build-site` | Build the site and run `check-docs` |
| `npm run check:docs` | Verify the existing `site/dist` build |
| `npm run test:css` | Assert the compiled layout utility groups |
| `npm run test:snapshot` | Check the compiled class list against the committed snapshot |
| `npm run snapshot:update` | Update the class snapshot after an intentional class change |
| `npm run test:e2e` | Run the Playwright and axe layout checks |
| `npm run test:lighthouse` | Run the Lighthouse performance and accessibility budgets |
| `npm run generate-changelog` | Render the release section from the open milestone |

## Repository layout

| Path | Contents |
| --- | --- |
| `src/styles/lib/` | Utility library Sass source and themes |
| `site/` | Astro documentation site |
| `docs/redesign/` | Design and implementation history |
| `scripts/` | Library, test and changelog tooling |
| `tests/` | Class-list snapshot |
| `skills/` | Project-scoped AI agent skills |
| `.github/` | CI, Pages deployment, issue/PR templates |

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Every release-note-worthy change needs an issue in the open milestone; the changelog is generated from closed issues.

- [Roadmap](ROADMAP.md)
- [1.9.0 milestone](https://github.com/adaleks/anywhere-flex/milestone/11)
- [Governance](GOVERNANCE.md)
- [Maintainers](MAINTAINERS.md)
- [Support](SUPPORT.md)
- [Security policy](SECURITY.md)

## Changelog and releases

Release notes are generated from GitHub issues, grouped by labels in [`.grenrc.json`](.grenrc.json):

```bash
GITHUB_TOKEN=$(gh auth token) npm run changelog:unreleased
GITHUB_TOKEN=$(gh auth token) npm run generate-changelog
```

Tag-driven publishing is handled by `.github/workflows/release.yml`. The workflow needs an `NPM_TOKEN` repository secret with publish rights to `@anywhere-ui/flex`; `id-token: write` is already declared for npm provenance. Use **Run workflow** with `dry_run: true` to validate a version before publishing.

See [CHANGELOG.md](CHANGELOG.md). Do not edit it by hand.

## AI-assisted development

The repository includes [AGENTS.md](AGENTS.md), [CLAUDE.md](CLAUDE.md), GitHub Copilot instructions and Cursor rules. Project skills live in [`skills/`](skills/):

- `skills/anywhere-flex-docs` — documentation changes
- `skills/anywhere-flex-release` — milestones, changelog and releases
- `skills/anywhere-flex-qa` — build, links, accessibility and responsive checks

AI tools must follow the same PR, verification and approval rules as human contributors.

Machine-readable documentation is available at `/llms.txt` and `/llms-full.txt` after a build.

## License

[MIT](LICENSE) © AdaleksTech and contributors.
