import fs from 'node:fs';
import path from 'node:path';

const version = (process.argv[2] ?? '').replace(/^v/, '');
const output = process.argv[3] ?? 'release-notes.md';
if (!/^\d+\.\d+\.\d+$/.test(version)) {
    console.error('Usage: node scripts/extract-release-notes.mjs <version> [output]');
    process.exit(1);
}

const changelog = fs.readFileSync(path.resolve(process.cwd(), 'CHANGELOG.md'), 'utf8');
const marker = `## [v${version}]`;
const start = changelog.indexOf(marker);
if (start === -1) {
    console.error(`No ${marker} section in CHANGELOG.md.`);
    process.exit(1);
}

const next = changelog.indexOf('\n---', start);
const section = changelog.slice(start, next === -1 ? undefined : next).trim();
fs.writeFileSync(output, `${section}\n`);
console.log(`Wrote ${output} (${section.split('\n').length} lines).`);
