import fs from 'node:fs';
import path from 'node:path';

const manifestPath = path.resolve(import.meta.dirname, '../site/src/data/utilities.generated.json');
const snapshotPath = path.resolve(import.meta.dirname, '../tests/utility-classes.snapshot.json');
const update = process.argv.includes('--update');

if (!fs.existsSync(manifestPath)) {
    console.error('site/src/data/utilities.generated.json is missing. Run the utility build first.');
    process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const classes = Object.keys(manifest).sort();

if (update) {
    fs.mkdirSync(path.dirname(snapshotPath), { recursive: true });
    fs.writeFileSync(snapshotPath, `${JSON.stringify(classes, null, 2)}\n`);
    console.log(`Wrote ${classes.length} classes to ${path.relative(process.cwd(), snapshotPath)}.`);
    process.exit(0);
}

if (!fs.existsSync(snapshotPath)) {
    console.error('Class snapshot is missing. Run npm run snapshot:update.');
    process.exit(1);
}

const expected = JSON.parse(fs.readFileSync(snapshotPath, 'utf8'));
const expectedSet = new Set(expected);
const currentSet = new Set(classes);
const added = classes.filter((name) => !expectedSet.has(name));
const removed = expected.filter((name) => !currentSet.has(name));

if (added.length || removed.length) {
    if (added.length) console.error(`Added classes:\n${added.map((name) => `  + ${name}`).join('\n')}`);
    if (removed.length) console.error(`Removed classes:\n${removed.map((name) => `  - ${name}`).join('\n')}`);
    console.error('Class list changed. Review the output, then update the snapshot with npm run snapshot:update.');
    process.exit(1);
}

console.log(`Class snapshot matches: ${classes.length} classes.`);
