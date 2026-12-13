# AGENTS.md — AnywhereFlex

Guidance for AI coding agents and human contributors working in this repository.

## What this project is

AnywhereFlex is a lightweight, framework-independent CSS utility framework for modern responsive interfaces. The repository contains:

| Part | Path | Status |
| --- | --- | --- |
| Utility library (Sass) | `src/styles/lib/` | Published as `@anywhere-ui/flex` |
| Documentation site | `site/` | Public site, built with Astro 5 |
| Tests | `tests/`, `site/tests/` | Class snapshot, Playwright layout and axe accessibility checks |
| Library build output | `dist/lib/` | Generated, git-ignored |
| Site build output | `site/dist/` | Generated, git-ignored |

The public site is a static Astro site deployed to GitHub Pages under `/anywhere-flex/`.

## Current state

- 85 content pages: 77 utility pages, 7 guides (Installation, Theming, Layout patterns, Real-World Patterns, Accessibility, Modern CSS, Why AnywhereFlex) and the home page.
- 84 documentation routes; 86 HTML files including `404.html`.
- Search is a build-time JSON index (`site/src/pages/search-index.json.ts`) with a custom dialog.
- Machine-readable docs are generated at `/llms.txt` and `/llms-full.txt`.
- Light, dark and system themes use the published `any-blue` / `any-blue-dark` themes plus site tokens.
- No competing utility-library branding appears in the public site. Do not reintroduce it; `site/scripts/check-docs.mjs` blocks it.

## Toolchain

- Node **22** (`.nvmrc`), npm.
- Astro **5.18** for the docs site.
- Sass for the library build (`npm run build-lib`).
- No backend, database or runtime service.

## Commands

Run site commands from the repository root:

```bash
npm run dev-site       # Astro dev server on http://localhost:4321
npm run build-site     # build the static site and run check-docs
npm run check:docs     # verify the existing site/dist build
```

Or from `site/`:

```bash
npm install
npm run dev
npm run build
```

Library-only build:

```bash
npm run build-lib
npm run test:css
npm run test:snapshot
npm run test:e2e
npm run test:lighthouse
```

Changelog and release helpers:

```bash
GITHUB_TOKEN=$(gh auth token) npm run changelog:unreleased
GITHUB_TOKEN=$(gh auth token) npm run generate-changelog
```

On PowerShell use `$env:GITHUB_TOKEN = gh auth token` before the command.

## Repository rules

1. **Do not add references to competing utility frameworks.** The public site is positioned strictly as AnywhereFlex. `check-docs` treats competitor names as a build failure.
2. **Do not edit generated files by hand:**
   - `site/dist/`
   - `site/public/vendor/` (copied from `dist/lib/` when available)
   - `site/src/data/utilities.generated.json` (generated from compiled CSS)
   - `dist/lib/`
3. **Utility pages are data-driven.** Edit `site/src/data/docs.ts`; the dynamic route renders all utility pages. Class tables come from `utilities.generated.json`.
4. **Every release-note-worthy change needs a GitHub issue** in the open semantic-version milestone, with a label from `.grenrc.json`. The changelog is generated from closed issues, not commits.
5. **Pull requests only.** Create a branch, open a PR and wait for review. AI agents must not commit, push, merge, tag or publish without explicit maintainer approval.
6. **No direct changes to `master`.** Keep the tree buildable and run `npm run build-site` before proposing a change.
7. **Do not rename `primary` tokens.** `--primary-color`, `.text-primary` and “Primary” buttons are semantic color names, not competitor branding.

## Documentation conventions

- Public copy is English, second person, short sentences.
- Every utility page needs a title, description, intro, at least one demo, a generated class table and a responsive note where relevant.
- Demos use real interface content, not Lorem ipsum.
- Do not use classes that are not in the compiled library. `check-docs` validates demo classes.
- Keep the page counts in `site/scripts/check-docs.mjs`, `docs/redesign/IMPLEMENTATION.md` and the README in sync when adding/removing pages.
- The old hash routes are redirected in `site/src/data/redirects.ts`; keep redirects valid.

## Changelog and release

- Configuration: `.grenrc.json`.
- Script: `scripts/changelog-unreleased.mjs`.
- Labels: `new feature`, `enhancement`, `bug`, `documentation`, `community`, `ci`, `internal`.
- The script picks the highest open semantic-version milestone and reads its **closed, non-PR issues**.
- `changelog:unreleased` updates the `## [Unreleased]` section.
- `generate-changelog` renders the dated release section.
- Release checklist: close the milestone, run the release script, review `CHANGELOG.md`, tag, create the GitHub release, publish npm only if the package changed.
- `.github/workflows/release.yml` handles tag-driven publishing with npm provenance; `NPM_TOKEN` is a repository secret and `dry_run` defaults to true for manual runs.

## Environment notes (Windows)

- The DSH sandbox may block the global npm cache. Use a workspace cache: `npm install --cache ./.npm-cache`.
- Lifecycle scripts may fail with `spawn EPERM`. Use `npm ci --ignore-scripts`; the site has no required postinstall.
- Astro/Vite may spawn a helper process on Windows. If the sandbox blocks it, run the build with full process permissions in a normal terminal.
- Headless Chrome/Edge cannot run under the restricted sandbox; screenshots need full process permissions.
- The repository history mixes CRLF and LF. Use `git diff --ignore-all-space` before assuming a real change.
- Node 20.12 is too old for some dependencies; use Node 22.

## AI skills

Project skills live in [`skills/`](skills/):

- `skills/anywhere-flex-docs/SKILL.md` — changing documentation pages.
- `skills/anywhere-flex-release/SKILL.md` — changelog, milestones and releases.
- `skills/anywhere-flex-qa/SKILL.md` — build, link, a11y and responsive verification.

Read `AGENTS.md` first, then the skill that matches the task.
