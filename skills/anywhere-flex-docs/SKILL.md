---
name: anywhere-flex-docs
description: Use when adding, editing or reviewing AnywhereFlex documentation pages, demos, navigation, class tables or guides in the Astro site under site/.
---

# AnywhereFlex documentation

## Read first

1. `AGENTS.md` — repository rules and commands.
2. `site/src/data/docs.ts` — page metadata, classes and demos.
3. `site/src/pages/docs/[...slug].astro` — the shared utility page renderer.
4. `site/src/styles/site.css` — design tokens and page styles.

## Workflow

1. Decide whether the change is a **utility page** or a **guide**.
   - Utility pages live in `site/src/data/docs.ts`; the route is generated.
   - Guides live in `site/src/pages/docs/*.astro`.
2. Add or edit the page:
   - `slug`, `title`, `description`, `group`, `order`, `intro`, `classes`, `demos`.
   - Classes must exist in the compiled CSS. Do not edit the generated class table by hand.
   - Demos must render from the same HTML string shown in the Code tab.
3. If the class list changed, regenerate the utility manifest:
   ```bash
   npm run build-lib
   node site/scripts/build-utilities.mjs
   ```
4. Run the site build and doc checks:
   ```bash
   npm run build-site
   ```
5. Review at 1440 px and at mobile width; check light and dark themes, search, and the mobile sidebar.

## Content rules

- English copy, second person, sentence case, short paragraphs.
- No Lorem ipsum and no competitor-brand references.
- One `h1`; sections use `h2` and `h3`.
- Every utility page needs at least one demo, a class reference table and a responsive note where applicable.
- Keep page counts in sync (currently 73 content pages, 72 docs routes, 74 HTML files including 404).

## Verification

`npm run build-site` runs `site/scripts/check-docs.mjs`, which verifies:

- page counts, required meta tags and canonical URLs;
- internal links and CSS assets;
- forbidden placeholder/competitor strings;
- every class used in a demo exists in the compiled library.
