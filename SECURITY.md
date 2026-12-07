# Security policy

## Supported versions

| Version | Supported |
| --- | --- |
| 1.0.x | Yes |
| < 1.0 | No |

The documentation site is static and has no server-side runtime. Security reports usually concern the published CSS package, build tooling or a dependency.

## Reporting a vulnerability

Please **do not open a public issue** for a security vulnerability.

Use GitHub's private vulnerability reporting:

1. Open the repository **Security** tab.
2. Choose **Report a vulnerability**.
3. Include affected version, reproduction, impact and any suggested fix.

If private reporting is unavailable, email **gjovanovic.st@gmail.com** with `[SECURITY]` in the subject.

## What to expect

- We aim to acknowledge a report within **3 business days**.
- We will confirm the affected versions and coordinate a fix and disclosure date.
- Credit will be given in the release notes unless you prefer to remain anonymous.

## Scope

In scope:

- the published `@anywhere-ui/flex` package;
- the documentation site and its build/deploy workflow;
- repository automation that could expose secrets or publish unauthorized artifacts.

Out of scope:

- vulnerabilities in third-party dependencies that are already publicly known and not exploitable through this project;
- social engineering;
- denial-of-service against GitHub Pages or GitHub itself.
