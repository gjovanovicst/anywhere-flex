import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(import.meta.dirname, '../dist');
const rawBase = process.env.PUBLIC_BASE_PATH ?? '/';
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/|\/$/g, '')}/`;

const errors = [];
const warnings = [];

const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        return entry.isDirectory() ? walk(full) : [full];
    });

if (!fs.existsSync(dist)) {
    console.error('dist/ is missing. Run the build first.');
    process.exit(1);
}

const files = walk(dist);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const docsHtml = htmlFiles.filter((file) => file.includes(`${path.sep}docs${path.sep}`));

if (htmlFiles.length < 75) {
    errors.push(`Expected at least 75 HTML files, found ${htmlFiles.length}.`);
}

const expectedDocs = 73;
if (docsHtml.length !== expectedDocs) {
    errors.push(`Expected ${expectedDocs} documentation pages, found ${docsHtml.length}.`);
}

const required = [
    { label: 'title', pattern: /<title>[^<]+<\/title>/ },
    { label: 'description', pattern: /<meta name="description" content="[^"]+"/ },
    { label: 'canonical', pattern: /<link rel="canonical" href="[^"]+"/ },
    { label: 'h1', pattern: /<h1[\s>]/ },
];

const forbidden = [
    { label: 'Lorem ipsum', pattern: /Lorem ipsum/i },
    { label: 'PrimeFlex', pattern: /PrimeFlex|primeflex/i },
    { label: 'PrimeFaces', pattern: /PrimeFaces|primefaces/i },
    { label: 'PrimeNG', pattern: /PrimeNG|primeng/i },
    { label: 'PrimeReact', pattern: /PrimeReact|primereact/i },
    { label: 'PrimeVue', pattern: /PrimeVue|primevue/i },
    { label: 'PrimeOne', pattern: /PrimeOne|primeone/i },
    { label: 'old package version', pattern: /anywhere-flex@1\.0\.0/i },
    { label: 'empty href', pattern: /href="#"/ },
    { label: 'missing class marker', pattern: /not found in build/ },
];

for (const file of htmlFiles) {
    if (file.endsWith('404.html')) continue;
    const html = fs.readFileSync(file, 'utf8');
    for (const check of required) {
        if (!check.pattern.test(html)) {
            errors.push(`${path.relative(dist, file)}: missing ${check.label}.`);
        }
    }
    for (const check of forbidden) {
        if (check.pattern.test(html)) {
            errors.push(`${path.relative(dist, file)}: contains "${check.label}".`);
        }
    }

    // Lightweight structural accessibility checks.
    let previousLevel = 0;
    for (const match of html.matchAll(/<h([1-6])\b/g)) {
        const level = Number(match[1]);
        if (previousLevel && level > previousLevel + 1) {
            errors.push(`${path.relative(dist, file)}: heading jump h${previousLevel} -> h${level}.`);
        }
        previousLevel = level;
    }

    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    for (const [id, count] of Object.entries(ids.reduce((acc, value) => ({ ...acc, [value]: (acc[value] ?? 0) + 1 }), {}))) {
        if (count > 1) errors.push(`${path.relative(dist, file)}: duplicate id "${id}".`);
    }

    for (const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
        if (!/\brel="[^"]*\bnoopener\b/.test(match[0])) {
            errors.push(`${path.relative(dist, file)}: target="_blank" without rel="noopener".`);
        }
    }

    for (const match of html.matchAll(/<img\b[^>]*>/g)) {
        if (!/\balt=(?:"|'|&#34;|&#39;)/.test(match[0])) {
            errors.push(`${path.relative(dist, file)}: image without alt text.`);
        }
    }
}

const searchPath = path.join(dist, 'search-index.json');
if (!fs.existsSync(searchPath)) {
    errors.push('search-index.json is missing.');
} else {
    const index = JSON.parse(fs.readFileSync(searchPath, 'utf8'));
    if (!Array.isArray(index) || index.length < 73) {
        errors.push(`Search index should contain at least 73 entries, found ${Array.isArray(index) ? index.length : 'not an array'}.`);
    }
}

const sitemapPath = path.join(dist, 'sitemap.xml');
if (!fs.existsSync(sitemapPath)) {
    errors.push('sitemap.xml is missing.');
} else {
    const urls = [...fs.readFileSync(sitemapPath, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
    if (urls.length !== 74) {
        errors.push(`Sitemap should contain 74 URLs, found ${urls.length}.`);
    }
}

for (const name of ['llms.txt', 'llms-full.txt']) {
    const file = path.join(dist, name);
    if (!fs.existsSync(file)) {
        errors.push(`${name} is missing.`);
        continue;
    }
    const text = fs.readFileSync(file, 'utf8');
    if (text.length < 500) errors.push(`${name} is unexpectedly short.`);
    const docLinks = [...text.matchAll(/\/docs\/[^)\s]+/g)].length;
    if (docLinks < 73) errors.push(`${name} should reference all 73 documentation routes, found ${docLinks}.`);
}

const manifestPath = path.resolve(import.meta.dirname, '../src/data/utilities.generated.json');
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};
const siteClasses = new Set(['inputfield', 'demo-stage', 'demo', 'demo-box', 'box']);
for (const file of docsHtml) {
    const html = fs.readFileSync(file, 'utf8');
    for (const block of html.matchAll(/<div class="demo-stage">([\s\S]*?)<\/div>\s*<div class="demo-code">/g)) {
        for (const classAttribute of block[1].matchAll(/class="([^"]+)"/g)) {
            for (const token of classAttribute[1].split(/\s+/).filter(Boolean)) {
                if (siteClasses.has(token) || manifest[token] || manifest[`${token}:hover`]) continue;
                errors.push(`${path.relative(dist, file)}: demo uses unknown class "${token}".`);
            }
        }
    }
}

const resolveTarget = (url, fromFile) => {
    let clean = url.split('#')[0].split('?')[0];
    if (!clean || clean === '/') return path.join(dist, 'index.html');
    let rootRelative = clean.startsWith('/');
    if (base !== '/' && clean.startsWith(base)) {
        clean = clean.slice(base.length);
        rootRelative = true;
    }
    const target = rootRelative
        ? path.join(dist, clean.replace(/^\//, ''))
        : path.resolve(path.dirname(fromFile), clean);
    if (clean.endsWith('/')) return path.join(target, 'index.html');
    if (path.extname(clean)) return target;
    return path.join(target, 'index.html');
};

const internalLinkPattern = /(?:href|src)="([^"]+)"/g;
for (const file of htmlFiles) {
    const html = fs.readFileSync(file, 'utf8');
    for (const match of html.matchAll(internalLinkPattern)) {
        const url = match[1];
        if (!url || /^(https?:|mailto:|data:|javascript:)/.test(url) || url.startsWith('#')) continue;
        if (url.includes('${')) {
            errors.push(`${path.relative(dist, file)}: unresolved template in "${url}".`);
            continue;
        }
        const target = resolveTarget(url, file);
        if (!fs.existsSync(target)) {
            errors.push(`${path.relative(dist, file)}: broken link "${url}".`);
        }
    }
}

// Check that assets referenced from compiled CSS (fonts, images) exist under the base path.
for (const file of files.filter((entry) => entry.endsWith('.css'))) {
    const css = fs.readFileSync(file, 'utf8');
    for (const match of css.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)) {
        const url = match[2];
        if (/^(https?:|data:)/.test(url)) continue;
        if (url.startsWith('#')) continue;        let target;
        if (url.startsWith('/')) {
            let clean = url;
            if (base !== '/' && clean.startsWith(base)) clean = clean.slice(base.length);
            target = path.join(dist, clean.replace(/^\//, ''));
        } else {
            target = path.resolve(path.dirname(file), url.split('#')[0].split('?')[0]);
        }
        if (!fs.existsSync(target)) {
            errors.push(`${path.relative(dist, file)}: missing CSS asset "${url}".`);
        }
    }
}

if (warnings.length) {
    for (const warning of warnings) console.warn(`WARN ${warning}`);
}
if (errors.length) {
    for (const error of errors) console.error(`FAIL ${error}`);
    console.error(`\n${errors.length} problem(s) found.`);
    process.exit(1);
}

console.log(`Checked ${htmlFiles.length} HTML files, ${docsHtml.length} docs pages, ${fs.existsSync(sitemapPath) ? 'sitemap' : 'no sitemap'}, and internal links.`);
console.log('Documentation checks passed.');
