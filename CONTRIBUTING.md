# Contributing to AnywhereFlex

Thank you for helping improve AnywhereFlex. This guide covers the public documentation site, the utility library and the release process.

## Code of conduct

By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md). Report unacceptable behavior to **gjovanovic.st@gmail.com**.

## Ways to contribute

- Report a bug with the bug report template.
- Propose a feature or a documentation improvement.
- Improve examples, copy or accessibility.
- Fix an issue from the current milestone, especially ones marked `good first issue` or `help wanted`.
- Review pull requests.

Please search existing issues before opening a new one. Every release-note-worthy change should have an issue in the [open milestone](https://github.com/adaleks/anywhere-flex/milestone/2); that issue is what generates the changelog.

## Repository layout

| Path | What it is |
| --- | --- |
| `src/styles/lib/` | Utility library source (Sass) |
| `site/` | Public Astro documentation site |
| `docs/redesign/` | Design/implementation history and screenshots |
| `tests/` | Class-list snapshot used by CI |
| `scripts/` | Library, test and changelog tooling |

## Setup

Requirements: **Node 22** and npm.

```bash
git clone https://github.com/adaleks/anywhere-flex.git
cd anywhere-flex

# Documentation site
cd site
npm install
npm run dev
```

The dev server runs at `http://localhost:4321`.

To work on the library itself:

```bash
npm install
npm run build-lib
```

This writes `dist/lib/anywhere-flex.css`, `dist/lib/anywhere-flex.min.css` and the themes. The site uses the vendored copy in `site/public/vendor/`; refresh it with:

```bash
node site/scripts/copy-vendor.mjs
```

## Branches and commits

- Branch from `master`; do not commit directly to `master`.
- Use short, descriptive branch names: `docs/fix-padding-example`, `fix/mobile-sidebar`.
- Prefer conventional commit prefixes: `feat:`, `fix:`, `docs:`, `chore:`, `ci:`.
- Keep pull requests focused. Separate unrelated refactors.
- Reference the issue in the PR description, for example `Closes #123`.

## Pull requests

A pull request should:

- explain **what** changed and **why**;
- link the issue;
- include screenshots for visual changes;
- list the commands you ran;
- keep the build green.

Before opening a PR:

```bash
npm run build-site
npm run check:docs
```

`build-site` runs the documentation checks, including page counts, metadata, internal links, CSS assets, forbidden strings and demo classes.

For utility or layout changes, also run:

```bash
npm run test:css
npm run test:snapshot
npm run test:e2e
npm run test:lighthouse
```

`test:e2e` needs Playwright Chromium; see `site/README.md`.

For production-path verification:

```bash
PUBLIC_BASE_PATH=/anywhere-flex/ npm run build-site
```

## Documentation conventions

- Public copy is English, second person, short sentences.
- Utility pages are data-driven; edit `site/src/data/docs.ts`, not generated HTML.
- Class tables come from `site/src/data/utilities.generated.json`.
- Every page needs a title, description, intro, at least one demo and a class table.
- No Lorem ipsum and no competing utility-framework branding.
- Use real interface examples.
- Check light/dark themes and a narrow viewport.

More detail: [`AGENTS.md`](AGENTS.md) and the project skills under [`skills/`](skills/).

## Changelog

Do not edit `CHANGELOG.md` by hand. It is generated from **closed issues in the open semantic-version milestone**, grouped by labels from [`.grenrc.json`](.grenrc.json).

Maintainers run:

```bash
GITHUB_TOKEN=$(gh auth token) npm run changelog:unreleased
GITHUB_TOKEN=$(gh auth token) npm run generate-changelog
```

Publishing is automated by `.github/workflows/release.yml`. It needs the `NPM_TOKEN` repository secret and uses npm provenance. Maintainers can run it from **Actions → Release** with `dry_run: true` before tagging.

## Label guide

| Label | Use |
| --- | --- |
| `bug` | A defect |
| `enhancement` | A new capability or improvement |
| `new feature` | A notable new feature |
| `documentation` | Docs, examples, copy |
| `community` | Open-source readiness, governance |
| `ci` | Build, test and deployment automation |
| `internal` | Maintenance that still belongs in release notes |
| `good first issue` | Suitable for a first contribution |
| `help wanted` | Maintainers would welcome help |
| `skip-changelog` | Do not include this issue in release notes |

## AI-assisted contributions

AI assistance is welcome. You are responsible for the result:

- read `AGENTS.md` and the relevant skill in `skills/`;
- run the build and checks yourself;
- disclose substantial AI assistance in the PR when it affects design or architecture;
- do not let an agent push, merge, tag or publish without maintainer approval.

## Security

Do not open a public issue for a vulnerability. Follow [SECURITY.md](SECURITY.md).

## Questions

Read the [documentation](https://adaleks.github.io/anywhere-flex/), then open an issue using the appropriate template. GitHub Discussions are not enabled for this repository.
