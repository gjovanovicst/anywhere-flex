# GitHub Copilot instructions — AnywhereFlex

Read `AGENTS.md` for the full repository contract.

## Scope

- Public documentation site: `site/` (Astro 5, static, GitHub Pages under `/anywhere-flex/`).
- Utility library: `src/styles/lib/` (Sass, published as `@anywhere-ui/flex`).
- Legacy webpack showcase: `src/` and `config/`; archived, do not extend it unless asked.

## Commands

```bash
npm run dev-site
npm run build-site
npm run check:docs
```

## Rules

- Never add competing utility-framework branding. The public site is AnywhereFlex only.
- Do not edit generated files: `site/dist/`, `site/public/vendor/`, `site/src/data/utilities.generated.json`, `dist/lib/`.
- Edit utility pages in `site/src/data/docs.ts`; class tables are generated.
- Run `npm run build-site` before proposing a change.
- Release notes come from closed issues in the open milestone, via `.grenrc.json` and `scripts/changelog-unreleased.mjs`.
- Do not commit, push, merge, tag or publish without explicit maintainer approval.
- Add or update tests/checks when behavior changes; do not weaken `check-docs` to make a build pass.
