---
name: anywhere-flex-release
description: Use when preparing a milestone, closing issues for a release, generating CHANGELOG.md or creating a GitHub release for AnywhereFlex.
---

# AnywhereFlex release

## Model

Release notes are generated from **closed, non-PR issues in the open semantic-version milestone**, grouped by labels in `.grenrc.json`. Commits and merged pull requests are not used directly.

## Before you start

1. Read `AGENTS.md`.
2. Confirm the target milestone exists and is open (for example `1.1.0`).
3. Confirm every release-note-worthy change has an issue in that milestone and a changelog label:
   - `new feature` or `enhancement`
   - `bug`
   - `documentation`
   - `community` or `ci`
   - `internal`
4. Do not edit `CHANGELOG.md` by hand.

## Generate the Unreleased section

```bash
GITHUB_TOKEN=$(gh auth token) npm run changelog:unreleased
```

PowerShell:

```powershell
$env:GITHUB_TOKEN = gh auth token
npm run changelog:unreleased
```

Use `npm run changelog:unreleased -- --dry-run` to preview.

## Cut a release

1. Close the release milestone only after all issues are done.
2. Run:
   ```bash
   GITHUB_TOKEN=$(gh auth token) npm run generate-changelog
   ```
3. Review `CHANGELOG.md` and the generated date.
4. Commit the changelog, tag the version, push the tag and create the GitHub release:
   ```bash
   git tag v1.1.0
   git push origin v1.1.0
   ```
   Extract the `## [v1.1.0]` section from `CHANGELOG.md` into a temporary notes file, review it, then:
   ```bash
   gh release create v1.1.0 --notes-file release-notes.md
   ```
5. Publish npm only if the library package changed.

## Guardrails

- Never tag, publish or push without explicit maintainer approval.
- Do not remove closed issues from a released milestone.
- If an issue does not belong in the changelog, add `skip-changelog`.
