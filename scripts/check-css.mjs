import fs from 'node:fs';
import path from 'node:path';

const cssPath = path.resolve(import.meta.dirname, '../dist/lib/anywhere-flex.css');
if (!fs.existsSync(cssPath)) {
    console.error('dist/lib/anywhere-flex.css is missing. Run npm run build-lib first.');
    process.exit(1);
}

const css = fs.readFileSync(cssPath, 'utf8');
const scales = [
    ['0', '0rem'],
    ['1', '0.25rem'],
    ['2', '0.5rem'],
    ['3', '1rem'],
    ['4', '1.5rem'],
    ['5', '2rem'],
    ['6', '3rem'],
    ['7', '4rem'],
    ['8', '5rem'],
];

const groups = [
    { prefix: 'gap', prop: 'gap' },
    { prefix: 'gap-x', prop: 'column-gap' },
    { prefix: 'gap-y', prop: 'row-gap' },
];

const failures = [];
for (const group of groups) {
    for (const [scale, value] of scales) {
        const className = `${group.prefix}-${scale}`;
        const pattern = new RegExp(`\\.${className}\\s*\\{[^}]*${group.prop}:\\s*${value.replace('.', '\\.')}\\s*!important`);
        if (!pattern.test(css)) failures.push(`${className} must set ${group.prop}: ${value} !important`);
    }
}

const aspects = [
    ['aspect-square', '1 / 1'],
    ['aspect-video', '16 / 9'],
    ['aspect-4x3', '4 / 3'],
    ['aspect-21x9', '21 / 9'],
    ['aspect-auto', 'auto'],
];

for (const [className, value] of aspects) {
    const pattern = new RegExp(`\\.${className}\\s*\\{[^}]*aspect-ratio:\\s*${value.replaceAll(' ', '\\s*')}\\s*!important`);
    if (!pattern.test(css)) failures.push(`${className} must set aspect-ratio: ${value} !important`);
}

if (!/\.sm\\:gap-0\s*\{/.test(css)) failures.push('Responsive .sm\\:gap-0 class is missing.');
if (!/\.sm\\:aspect-square\s*\{/.test(css)) failures.push('Responsive .sm\\:aspect-square class is missing.');

if (failures.length) {
    for (const failure of failures) console.error(`- ${failure}`);
    process.exit(1);
}

console.log(`CSS checks passed: ${groups.length * scales.length} gap classes, ${aspects.length} aspect ratios and responsive variants.`);
