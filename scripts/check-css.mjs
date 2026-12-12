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

for (let lines = 1; lines <= 6; lines += 1) {
    const className = `line-clamp-${lines}`;
    const pattern = new RegExp(`\\.${className}\\s*\\{[^}]*line-clamp:\\s*${lines}\\s*!important`);
    if (!pattern.test(css)) failures.push(`${className} must set line-clamp: ${lines} !important`);
}

if (!/\.truncate\s*\{[^}]*text-overflow:\s*ellipsis\s*!important/.test(css)) {
    failures.push('.truncate must set text-overflow: ellipsis !important');
}
if (!/\.line-clamp-none\s*\{[^}]*line-clamp:\s*unset\s*!important/.test(css)) {
    failures.push('.line-clamp-none must reset line-clamp');
}

const logicalSpacing = [
    ['m-inline', 'margin-inline'],
    ['m-block', 'margin-block'],
    ['p-inline', 'padding-inline'],
    ['p-block', 'padding-block'],
];
const logicalInsets = [
    ['inset-inline', 'inset-inline'],
    ['inset-block', 'inset-block'],
];
const insetValues = [
    ['0', '0'],
    ['50', '50%'],
    ['100', '100%'],
    ['auto', 'auto'],
];

for (const [prefix, prop] of logicalSpacing) {
    for (const [scale, value] of scales) {
        const className = `${prefix}-${scale}`;
        const pattern = new RegExp(`\\.${className}\\s*\\{[^}]*${prop}:\\s*${value.replace('.', '\\.')}\\s*!important`);
        if (!pattern.test(css)) failures.push(`${className} must set ${prop}: ${value} !important`);
    }
}

for (const [prefix, prop] of logicalInsets) {
    for (const [scale, value] of insetValues) {
        const className = `${prefix}-${scale}`;
        const pattern = new RegExp(`\\.${className}\\s*\\{[^}]*${prop}:\\s*${value}\\s*!important`);
        if (!pattern.test(css)) failures.push(`${className} must set ${prop}: ${value} !important`);
    }
}

if (!/\.sm\\:gap-0\s*\{/.test(css)) failures.push('Responsive .sm\\:gap-0 class is missing.');
if (!/\.sm\\:aspect-square\s*\{/.test(css)) failures.push('Responsive .sm\\:aspect-square class is missing.');
if (!/\.sm\\:object-cover\s*\{/.test(css)) failures.push('Responsive .sm\\:object-cover class is missing.');
if (!/\.sm\\:line-clamp-2\s*\{/.test(css)) failures.push('Responsive .sm\\:line-clamp-2 class is missing.');
if (!/\.sm\\:truncate\s*\{/.test(css)) failures.push('Responsive .sm\\:truncate class is missing.');
if (!/\.sm\\:m-inline-0\s*\{/.test(css)) failures.push('Responsive .sm\\:m-inline-0 class is missing.');
if (!/\.sm\\:inset-inline-0\s*\{/.test(css)) failures.push('Responsive .sm\\:inset-inline-0 class is missing.');

if (!/\.sr-only\s*\{[^}]*position:\s*absolute\s*!important/.test(css)) {
    failures.push('.sr-only must set position: absolute !important');
}
if (!/\.sr-only\s*\{[^}]*clip-path:\s*inset\(50%\)\s*!important/.test(css)) {
    failures.push('.sr-only must use the standard clip-path');
}
if (!/\.not-sr-only\s*\{[^}]*position:\s*static\s*!important/.test(css)) {
    failures.push('.not-sr-only must reset position');
}
if (!/\.sr-only-focusable:not\(:focus\):not\(:focus-within\)\s*\{[^}]*position:\s*absolute\s*!important/.test(css)) {
    failures.push('.sr-only-focusable must be hidden until focused');
}
if (!/\.sr-only-focusable\s*\{[^}]*--sr-only-focusable:\s*1/.test(css)) {
    failures.push('.sr-only-focusable needs a non-display manifest marker');
}
if (/\.sr-only-focusable\s*\{[^}]*display:/.test(css)) {
    failures.push('.sr-only-focusable must not override caller display utilities');
}

const focusRingBase = [
    ['.focus-ring', '--focus-ring-color', 'var\\(--primary-color\\)'],
    ['.focus-ring-inset', '--focus-ring-offset', '-2px'],
    ['.focus-ring-contrast', '--focus-ring-color', 'var\\(--text-color\\)'],
];
for (const [selector, property, value] of focusRingBase) {
    const pattern = new RegExp(`\\${selector}\\s*\\{[^}]*${property}:\\s*${value}`);
    if (!pattern.test(css)) failures.push(`${selector} must use ${property}: ${value}`);
}
for (const selector of ['.focus-ring:focus-visible', '.focus-ring-inset:focus-visible', '.focus-ring-contrast:focus-visible']) {
    const pattern = new RegExp(`${selector.replaceAll('.', '\\.')}[^}]*outline:\\s*2px`);
    if (!pattern.test(css)) failures.push(`${selector} must set a 2px outline`);
}
if (!/\.focus-ring-none:focus-visible\s*\{[^}]*outline:\s*none\s*!important/.test(css)) {
    failures.push('.focus-ring-none must remove the outline only when explicitly used');
}
if (!/@media \(forced-colors: active\)[\s\S]*outline-color:\s*CanvasText\s*!important/.test(css)) {
    failures.push('Focus rings must use CanvasText in forced-colors mode');
}
if (!/@media \(prefers-reduced-motion: reduce\)[\s\S]*animation-duration:\s*0\.01ms\s*!important/.test(css)) {
    failures.push('Reduced-motion media block must collapse animation durations');
}
if (!/@media \(prefers-reduced-motion: reduce\)[\s\S]*transition-duration:\s*0\.01ms\s*!important/.test(css)) {
    failures.push('Reduced-motion media block must collapse transition durations');
}

const textWrapUtilities = [
    ['text-wrap-balance', 'balance'],
    ['text-wrap-pretty', 'pretty'],
    ['text-wrap-wrap', 'wrap'],
    ['text-wrap-nowrap', 'nowrap'],
];
for (const [className, value] of textWrapUtilities) {
    const pattern = new RegExp(`\\.${className}\\s*\\{[^}]*text-wrap:\\s*${value}`);
    if (!pattern.test(css)) failures.push(`.${className} must set text-wrap: ${value}`);
}

const accentUtilities = [
    ['accent-auto', 'auto'],
    ['accent-primary', 'var\\(--primary-color\\)'],
    ['accent-current', 'currentColor'],
    ['accent-transparent', 'transparent'],
];
for (const [className, value] of accentUtilities) {
    const pattern = new RegExp(`\\.${className}\\s*\\{[^}]*accent-color:\\s*${value}`);
    if (!pattern.test(css)) failures.push(`.${className} must set accent-color: ${value}`);
}

const caretUtilities = [
    ['caret-auto', 'auto'],
    ['caret-primary', 'var\\(--primary-color\\)'],
    ['caret-current', 'currentColor'],
    ['caret-transparent', 'transparent'],
];
for (const [className, value] of caretUtilities) {
    const pattern = new RegExp(`\\.${className}\\s*\\{[^}]*caret-color:\\s*${value}`);
    if (!pattern.test(css)) failures.push(`.${className} must set caret-color: ${value}`);
}

const scrollSnapUtilities = [
    ['snap-none', 'scroll-snap-type', 'none'],
    ['snap-x', 'scroll-snap-type', 'x mandatory'],
    ['snap-y', 'scroll-snap-type', 'y mandatory'],
    ['snap-both', 'scroll-snap-type', 'both mandatory'],
    ['snap-start', 'scroll-snap-align', 'start'],
    ['snap-end', 'scroll-snap-align', 'end'],
    ['snap-center', 'scroll-snap-align', 'center'],
    ['snap-align-none', 'scroll-snap-align', 'none'],
    ['snap-normal', 'scroll-snap-stop', 'normal'],
    ['snap-always', 'scroll-snap-stop', 'always'],
];
for (const [className, property, value] of scrollSnapUtilities) {
    const pattern = new RegExp(`\\.${className}\\s*\\{[^}]*${property}:\\s*${value}`);
    if (!pattern.test(css)) failures.push(`.${className} must set ${property}: ${value}`);
}

const subgridUtilities = [
    ['grid-cols-subgrid', 'grid-template-columns', 'subgrid'],
    ['grid-rows-subgrid', 'grid-template-rows', 'subgrid'],
];
for (const [className, property, value] of subgridUtilities) {
    const pattern = new RegExp(`\\.${className}\\s*\\{[^}]*${property}:\\s*${value}`);
    if (!pattern.test(css)) failures.push(`.${className} must set ${property}: ${value}`);
}

const containerUtilities = [
    ['container-type-inline-size', 'container-type', 'inline-size'],
    ['container-type-size', 'container-type', 'size'],
    ['container-type-normal', 'container-type', 'normal'],
    ['container-name-card', 'container-name', 'card'],
    ['container-name-sidebar', 'container-name', 'sidebar'],
    ['container-name-main', 'container-name', 'main'],
];
for (const [className, property, value] of containerUtilities) {
    const pattern = new RegExp(`\\.${className}\\s*\\{[^}]*${property}:\\s*${value}`);
    if (!pattern.test(css)) failures.push(`.${className} must set ${property}: ${value}`);
}
if (!/@container \(min-width: 576px\)[\s\S]*\.cq-sm\\:flex-row\s*\{[^}]*flex-direction:\s*row/.test(css)) {
    failures.push('cq-sm:flex-row container variant is missing');
}
if (!/@container \(min-width: 768px\)[\s\S]*\.cq-md\\:p-4\s*\{[^}]*padding:\s*1\.5rem/.test(css)) {
    failures.push('cq-md:p-4 container variant is missing');
}

if (failures.length) {
    for (const failure of failures) console.error(`- ${failure}`);
    process.exit(1);
}

console.log(`CSS checks passed: ${groups.length * scales.length} gap classes, ${aspects.length} aspect ratios, ${objectFits.length + objectPositions.length} object classes, 8 line-clamp classes, ${textWrapUtilities.length} text-wrap classes, ${accentUtilities.length} accent classes, ${caretUtilities.length} caret classes, ${scrollSnapUtilities.length} scroll-snap classes, ${subgridUtilities.length} subgrid classes, 6 container classes and container variants, 44 logical classes, 7 accessibility/focus classes and responsive variants.`);
