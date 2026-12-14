# Roadmap

The canonical plan lives in GitHub milestones and issues. This file is a short orientation.

## 1.1.0 — Documentation and open-source readiness

Tracked in the [1.1.0 milestone](https://github.com/adaleks/anywhere-flex/milestone/2).

- Astro documentation site with 64 utility pages, 2 guides and a home page.
- Light/dark themes, search, mobile sidebar and legacy-route redirects.
- Open-source community files, issue/PR templates and CI.
- Changelog and release automation driven by issues and labels.
- AI agent instructions and reusable project skills.
- First GitHub Pages deployment from the new workflow.

## 1.2.0 — Modern layout utilities

Tracked in the [1.2.0 milestone](https://github.com/adaleks/anywhere-flex/milestone/3).

- Gap, row-gap and column-gap utilities.
- Aspect-ratio utilities.
- Object-fit and object-position utilities.
- Line-clamp and truncate utilities.
- RTL-aware logical margin, padding and inset utilities.
- Layout patterns guide, CSS/visual regression tests and the 1.2.0 release.

## 1.3.0 — Lean repository and docs platform

Tracked in the [1.3.0 milestone](https://github.com/adaleks/anywhere-flex/milestone/4).

- Remove the archived webpack showcase and prune root dependencies.
- Replace gulp and dot-json with Node library build scripts.
- Add axe accessibility checks and Lighthouse CI budgets.
- Optimize the Inter font with WOFF2 and preload.
- Add a system theme option.
- Generate `llms.txt` and `llms-full.txt`.
- Automate releases with GitHub Actions and npm provenance.

## 1.4.0 — Accessibility hardening

Tracked in the [1.4.0 milestone](https://github.com/adaleks/anywhere-flex/milestone/5).

- Add `sr-only` and focus-visible ring utilities.
- Respect `prefers-reduced-motion`.
- Extend axe coverage to every route and both themes.
- Audit forced-colors and Windows High Contrast.
- Add an accessibility guide.
- Add visual regression snapshots for key pages.

## 1.4.1 — sr-only-focusable hotfix

Tracked in the [1.4.1 milestone](https://github.com/adaleks/anywhere-flex/milestone/6).

- Keep `.hidden` authoritative when combined with `.sr-only-focusable`.
- Add a regression test for the combined classes.

## 1.5.0 — Modern CSS utilities

Tracked in the [1.5.0 milestone](https://github.com/adaleks/anywhere-flex/milestone/7).

- Container queries with `cq-*` variants.
- Scroll-snap utilities.
- Text-wrap, accent-color and caret-color utilities.
- Subgrid helpers.
- A modern CSS guide.

## 1.6.0 — Adoption and positioning

Tracked in the [1.6.0 milestone](https://github.com/adaleks/anywhere-flex/milestone/8).

- Framework-independent positioning and metadata.
- Framework installation guides.
- Real-world layout patterns.
- npm README and package metadata.
- Standalone and Anywhere UI integration recipes.
- Adoption and usage page.

## 1.7.0 — Playground and cheatsheet

Tracked in the [1.7.0 milestone](https://github.com/adaleks/anywhere-flex/milestone/9).

- Interactive playground with viewport and theme controls.
- Generated, filterable cheatsheet.
- Discovery through navigation, search, sitemap and llms.
- Playwright, axe and visual coverage for both tools.

## 1.8.0 — Examples and integrations

Tracked in the [1.8.0 milestone](https://github.com/adaleks/anywhere-flex/milestone/10).

- StackBlitz examples for the four starters.
- Framework starter templates.
- Playground presets and deep links.
- Cheatsheet CSV and JSON export.
- Examples page and discovery.
- CI builds for examples and hosted-link checks.

## 1.9.0 — Theme builder and production

Tracked in the [1.9.0 milestone](https://github.com/adaleks/anywhere-flex/milestone/11).

- Interactive theme builder with tokens, presets and contrast checks.
- Theme builder discovery.
- Production and compatibility guide.
- Playwright, axe and visual coverage for the builder.

## Later

- A standalone playground page and a generated cheatsheet.
- Versioned documentation when a second library major/minor needs it.
- Search analytics and page feedback.

## Not planned

- A backend, user accounts or a CMS.
- Renaming or breaking the existing utility class API without a major release.
- Content that positions AnywhereFlex as a fork of, or an alternative to, another utility framework.
