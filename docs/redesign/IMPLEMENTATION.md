# Implementation report — AnywhereFlex documentation site

**Date:** 7 December 2026  
**Status:** built and verified locally; not deployed.

## What was implemented

- A new Astro 5 documentation site in [`site/`](../../site/).
- 67 content pages:
  - 64 utility pages, generated from [`site/src/data/docs.ts`](../../site/src/data/docs.ts).
  - 2 guides: Installation and Theming.
  - A new home page with an interactive flex playground.
- No competitor branding: the old Migration page and every competitor-brand reference were removed. The public site is now positioned strictly as AnywhereFlex.
- A shared design system in [`site/src/styles/site.css`](../../site/src/styles/site.css):
  - Light and dark themes.
  - Inter typography, the new brand mark and blue/cyan accent.
  - Header, sidebar, TOC, demo frames, class tables, palettes, code blocks, pager and search dialog.
- Navigation, breadcrumbs, prev/next and a 66-entry search index generated from the same page data.
- Mobile sidebar with independent vertical scrolling and scroll-position persistence across page navigation.
- Client-side redirects for every old hash route (for example `/#/setup` → `/docs/getting-started/`).
- Build-time utility metadata generated from the compiled library CSS:
  - [`site/src/data/utilities.generated.json`](../../site/src/data/utilities.generated.json).
- Documentation checks in [`site/scripts/check-docs.mjs`](../../site/scripts/check-docs.mjs):
  - 66 docs pages, 67 sitemap URLs, all required meta tags.
  - Internal links and CSS assets resolve.
  - No `not found in build`, Lorem ipsum, `href="#"`, old version or competitor-brand references.
  - Every class used in a demo exists in the compiled library.
- SEO assets: sitemap, robots.txt, canonical URLs, Open Graph/Twitter metadata and a generated 1200×630 `og.png`.
- GitHub Pages workflow at [`.github/workflows/pages.yml`](../../.github/workflows/pages.yml), with `PUBLIC_BASE_PATH=/anywhere-flex/`.

## Verification performed

| Check | Result |
|---|---|
| `npm run build` in `site/` | Passes |
| `scripts/check-docs.mjs` | Passes (68 HTML files, 66 docs, 67 sitemap URLs) |
| Production base path `/anywhere-flex/` | Build and checks pass; CSS, font and assets load |
| Legacy hash redirect | `/#/setup` resolves to the new Installation page |
| Search | “justify” returns Justify Content and Text Align |
| Preview/Code tabs | Code tab hides preview and shows highlighted code |
| Theme toggle | Switches between light and dark |
| Light/dark screenshots | Captured at 1440 px |
| Mobile layout | Verified at 500 px and in a 390 px viewport frame |

Screenshots: [home](screenshots/home.png) and [docs](screenshots/docs.png). Full verification details: [QA-REPORT.md](QA-REPORT.md).

## Open source and AI readiness

- Community files: `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `SUPPORT.md`, `GOVERNANCE.md`, `MAINTAINERS.md`, `ROADMAP.md` and `CODEOWNERS`.
- GitHub issue forms for bugs, features and documentation; PR template; `ci.yml` for pull requests.
- Issue-driven changelog: `CHANGELOG.md`, `.grenrc.json`, `scripts/changelog-unreleased.mjs` and npm scripts.
- AI instructions: `AGENTS.md`, `CLAUDE.md`, `.github/copilot-instructions.md`, `.cursor/rules/anywhere-flex.mdc`.
- Project skills: `skills/anywhere-flex-docs`, `skills/anywhere-flex-release`, `skills/anywhere-flex-qa`.
- GitHub milestone **1.1.0** contains 8 completed issues and 5 release/deployment follow-ups.

## How to run

```bash
cd site
npm install
npm run dev
```

Production build:

```bash
PUBLIC_BASE_PATH=/anywhere-flex/ npm run build
```

The output is in `site/dist/`. The workflow deploys that folder to GitHub Pages when the repository Pages source is set to **GitHub Actions**.

## Remaining decisions / follow-ups

1. **Deploy:** push the workflow and enable GitHub Pages → GitHub Actions. Until then the live fork still uses the old broken deployment.
2. **Library release:** `@anywhere-ui/flex@1.0.2` still ships CSS only. The Installation page now explains this honestly. Publishing a 1.1 release with Sass sources and a dark theme remains a product decision.
3. **Search:** the site uses a small build-time JSON index (no runtime dependency). Pagefind can replace it later without changing the UI.
4. **Content review:** all pages have examples and class tables, but a human pass on copy and demo choices is still recommended before launch.
5. **Legacy site:** the old webpack site remains in `src/` and `config/` for reference. It can be removed once the new site has been live for a release.
