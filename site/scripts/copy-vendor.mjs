import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');
const publicDir = path.resolve(import.meta.dirname, '../public/vendor');
const files = [
    ['dist/lib/anywhere-flex.min.css', 'anywhere-flex.min.css'],
    ['dist/lib/themes/any-blue.css', 'any-blue.css'],
    ['dist/lib/themes/any-blue-dark.css', 'any-blue-dark.css'],
];

fs.mkdirSync(publicDir, { recursive: true });

for (const [source, target] of files) {
    const sourcePath = path.join(root, source);
    if (!fs.existsSync(sourcePath)) {
        console.warn(`Warning: ${source} is missing; keeping the committed site/public/vendor/${target}.`);
        continue;
    }
    fs.copyFileSync(sourcePath, path.join(publicDir, target));
    console.log(`Copied ${source} -> site/public/vendor/${target}`);
}
