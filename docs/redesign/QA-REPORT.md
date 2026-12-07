# QA report — 1.1.0 documentation site

**Date:** 8 December 2026  
**Build:** `npm run build-site`  
**Result:** documentation checks pass; automated HTML/a11y audit is clean.

## Automated checks

| Check | Result |
| --- | --- |
| HTML files | 68 (66 docs + home + 404) |
| Docs routes | 66 |
| Sitemap URLs | 67 |
| Search entries | 66 |
| Internal links | 0 broken |
| CSS/font assets | 0 missing |
| `not found in build` classes | 0 |
| Duplicate IDs | 0 |
| Heading-level jumps | 0 |
| `target="_blank"` without `noopener` | 0 |
| Images without alt | 0 |
| Form controls without a label/`aria-label` | 0 |
| Competitor-brand references in build | 0 |

`npm run check:docs` enforces the link, asset, metadata, page-count, demo-class and structural checks.

## Manual checks

- 1440 px home, utility page, palette, Installation and Theming.
- 500 px header, mobile sidebar, scroll position, code blocks and tables.
- Light and dark themes.
- Search (`⌘K` / `Ctrl+K`) and result navigation.
- Preview/Code tabs, copy buttons and theme toggle.
- Legacy hash route redirect (`/#/setup`).
- Deployed site: home, docs, CSS, search index and sitemap return 200.
- Canonical, `og:url`, robots and sitemap point at `https://adaleks.github.io/anywhere-flex/`.

## Known follow-ups

- Human copy review of all 64 utility pages is still recommended before tagging 1.1.0 (tracked in #19).
- The published npm package still contains compiled CSS only; Sass sources and a dark theme are tracked in #21.
- Library build coverage is included in the CI workflow (#22).
- GitHub Actions currently emits a Node 20 deprecation warning for third-party actions; track the action major-version upgrades once available.
