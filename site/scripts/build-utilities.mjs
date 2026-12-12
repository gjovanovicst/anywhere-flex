import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../..');
const cssPath = path.join(root, 'dist/lib/anywhere-flex.css');
const outPath = path.resolve(import.meta.dirname, '../src/data/utilities.generated.json');

if (!fs.existsSync(cssPath)) {
    console.error(`Missing ${cssPath}. Run "npm run build-lib" first.`);
    process.exit(1);
}

const css = fs.readFileSync(cssPath, 'utf8');

const stripComments = (value) => value.replace(/\/\*[\s\S]*?\*\//g, '');

function findClosingBrace(input, openIndex) {
    let depth = 0;
    let quote = null;
    for (let i = openIndex; i < input.length; i += 1) {
        const char = input[i];
        if (quote) {
            if (char === '\\') i += 1;
            else if (char === quote) quote = null;
            continue;
        }
        if (char === '"' || char === "'") {
            quote = char;
            continue;
        }
        if (char === '{') depth += 1;
        else if (char === '}') {
            depth -= 1;
            if (depth === 0) return i;
        }
    }
    return -1;
}

const utilities = new Map();

function addRule(selectorText, declarationText) {
    const declarations = declarationText
        .split(';')
        .map((declaration) => declaration.trim())
        .filter(Boolean)
        .map((declaration) => declaration.replace(/\s+/g, ' ').replace(/\s*!\s*important/g, ' !important'));

    if (!declarations.length) return;

    for (const rawSelector of selectorText.split(',')) {
        const selector = rawSelector
            .trim()
            .replace(/\\:/g, ':')
            .replace(/\\\./g, '.');

        // Only document single-class rules, optionally with a pseudo state.
        const match = selector.match(/^\.([a-zA-Z0-9_-]+(?::[a-zA-Z0-9_-]+)*)(?::(hover|focus|focus-visible|active))?$/);
        if (!match) continue;

        const className = match[1];
        const state = match[2] ?? null;
        const key = state ? `${className}:${state}` : className;

        const existing = utilities.get(key);
        if (!existing) {
            utilities.set(key, {
                declarations,
                responsive: false,
                state,
            });
        } else {
            for (const declaration of declarations) {
                if (!existing.declarations.includes(declaration)) existing.declarations.push(declaration);
            }
        }
    }
}

function parseRules(input, responsive = false) {
    let index = 0;
    const source = stripComments(input);

    while (index < source.length) {
        while (index < source.length && /\s/.test(source[index])) index += 1;
        if (index >= source.length) break;

        if (source.startsWith('@media', index) || source.startsWith('@supports', index) || source.startsWith('@container', index)) {
            const open = source.indexOf('{', index);
            if (open === -1) break;
            const close = findClosingBrace(source, open);
            if (close === -1) break;
            const inner = source.slice(open + 1, close);
            parseRules(inner, source.startsWith('@media', index) || source.startsWith('@container', index) ? true : responsive);
            index = close + 1;
            continue;
        }

        if (source[index] === '@') {
            const open = source.indexOf('{', index);
            if (open === -1) break;
            const close = findClosingBrace(source, open);
            if (close === -1) break;
            index = close + 1;
            continue;
        }

        const open = source.indexOf('{', index);
        if (open === -1) break;
        const close = source.indexOf('}', open);
        if (close === -1) break;

        const selectorText = source.slice(index, open).trim();
        const declarationText = source.slice(open + 1, close);
        if (selectorText && !selectorText.startsWith('@')) addRule(selectorText, declarationText);
        index = close + 1;
    }
}

parseRules(css);

// Mark base classes that have responsive variants (md:foo, lg:foo, ...).
for (const key of utilities.keys()) {
    const variant = key.match(/^(sm|md|lg|xl):(.+)$/);
    if (!variant) continue;
    let base = variant[2];
    const stateIndex = base.lastIndexOf(':');
    if (stateIndex > 0) base = base.slice(0, stateIndex);
    const baseUtility = utilities.get(base);
    if (baseUtility) baseUtility.responsive = true;
}

const sorted = Object.fromEntries(
    [...utilities.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, value]) => [
            name,
            {
                declarations: value.declarations,
                responsive: value.responsive,
                state: value.state,
            },
        ])
);

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`Wrote ${Object.keys(sorted).length} utilities to ${path.relative(root, outPath)}`);
