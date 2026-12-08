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
4. Commit the changelog and merge it before tagging.
5. Run the **Release** GitHub Actions workflow, or push the tag manually:
   ```bash
   git tag v1.3.0
   git push origin v1.3.0
   ```
   The workflow verifies the package version, builds/tests, checks for duplicate npm/GitHub releases, publishes with provenance, and creates the GitHub release from the generated changelog section.
6. For a manual dry run, use **Run workflow** with the version and `dry_run: true`.
7. Publish npm only if the library package changed.

## Release workflow setup

- Add a repository secret `NPM_TOKEN` with publish rights to `@anywhere-ui/flex`.
- Keep `id-token: write` enabled for npm provenance.
- The workflow is tag-driven (`v*`) or manual with a version input.
- Manual runs default to `dry_run: true`.
- Do not run two releases for the same version; the workflow rejects duplicates.

## Guardrails

- Never tag, publish or push without explicit maintainer approval.
- Do not remove closed issues from a released milestone.
- If an issue does not belong in the changelog, add `skip-changelog`.
