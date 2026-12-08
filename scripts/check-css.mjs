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

const objectFits = [
    ['object-contain', 'contain'],
    ['object-cover', 'cover'],
    ['object-fill', 'fill'],
    ['object-none', 'none'],
    ['object-scale-down', 'scale-down'],
];

const objectPositions = [
    ['object-center', 'center'],
    ['object-top', 'top'],
    ['object-bottom', 'bottom'],
    ['object-left', 'left'],
    ['object-right', 'right'],
    ['object-top-left', 'top left'],
    ['object-top-right', 'top right'],
    ['object-bottom-left', 'bottom left'],
    ['object-bottom-right', 'bottom right'],
];

for (const [className, value] of objectFits) {
    const pattern = new RegExp(`\\.${className}\\s*\\{[^}]*object-fit:\\s*${value}\\s*!important`);
    if (!pattern.test(css)) failures.push(`${className} must set object-fit: ${value} !important`);
}

for (const [className, value] of objectPositions) {
    const pattern = new RegExp(`\\.${className}\\s*\\{[^}]*object-position:\\s*${value.replaceAll(' ', '\\s*')}\\s*!important`);
    if (!pattern.test(css)) failures.push(`${className} must set object-position: ${value} !important`);
}

if (!/\.sm\\:gap-0\s*\{/.test(css)) failures.push('Responsive .sm\\:gap-0 class is missing.');
if (!/\.sm\\:aspect-square\s*\{/.test(css)) failures.push('Responsive .sm\\:aspect-square class is missing.');
if (!/\.sm\\:object-cover\s*\{/.test(css)) failures.push('Responsive .sm\\:object-cover class is missing.');

if (failures.length) {
    for (const failure of failures) console.error(`- ${failure}`);
    process.exit(1);
}

console.log(`CSS checks passed: ${groups.length * scales.length} gap classes, ${aspects.length} aspect ratios, ${objectFits.length + objectPositions.length} object classes and responsive variants.`);
