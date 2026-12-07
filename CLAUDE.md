# Claude Code instructions

Read [`AGENTS.md`](AGENTS.md) first. It is the source of truth for this repository.

Key rules:

- Work in `site/` for the public documentation site; the library source is `src/styles/lib/`.
- Run `npm run build-site` before proposing changes.
- Never add competing utility-framework branding.
- Never edit generated files: `site/dist/`, `site/public/vendor/`, `site/src/data/utilities.generated.json`, `dist/lib/`.
- Release notes are generated from issues in the open milestone, not from commits.
- Do not commit, push, merge, tag or publish without explicit maintainer approval.

Useful commands:

```bash
npm run dev-site
npm run build-site
npm run check:docs
```

Project skills: `skills/anywhere-flex-docs`, `skills/anywhere-flex-release`, `skills/anywhere-flex-qa`.
