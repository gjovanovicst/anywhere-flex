import fs from 'node:fs';
import path from 'node:path';

const roots = ['site/src', 'examples', 'README.md'];
const extensions = new Set(['.md', '.astro', '.ts', '.js', '.jsx', '.json', '.html', '.vue']);
const links = new Set();

function walk(target) {
    if (!fs.existsSync(target)) return;
    const stat = fs.statSync(target);
    if (stat.isDirectory()) {
        if (['node_modules', 'dist', '.git', '.angular', '.npm-cache', 'test-results'].includes(path.basename(target))) return;
        for (const entry of fs.readdirSync(target)) walk(path.join(target, entry));
        return;
    }
    if (!extensions.has(path.extname(target))) return;
    const text = fs.readFileSync(target, 'utf8');
    for (const match of text.matchAll(/https:\/\/(?:[\w-]+\.)?(?:stackblitz\.com|codesandbox\.io)\/[^\s"'<>)]*/gi)) {
        links.add(match[0].replace(/[.,;:]+$/, ''));
    }
}

for (const root of roots) walk(root);

if (links.size === 0) {
    console.log('No hosted example links found.');
    process.exit(0);
}

let failed = false;
for (const link of links) {
    let response;
    try {
        response = await fetch(link, {
            redirect: 'follow',
            signal: AbortSignal.timeout(15_000),
            headers: { 'User-Agent': 'AnywhereFlex-link-check' },
        });
    } catch (error) {
        console.error(`FAIL ${link} — ${error.message}`);
        failed = true;
        continue;
    }

    if (response.status === 403 || response.status === 429) {
        console.warn(`WARN ${link} — HTTP ${response.status} (sandbox may be rate-limiting)`);
        continue;
    }

    if (response.status < 200 || response.status >= 400) {
        console.error(`FAIL ${link} — HTTP ${response.status}`);
        failed = true;
    } else {
        console.log(`OK   ${link} — HTTP ${response.status}`);
    }
}

if (failed) process.exit(1);
