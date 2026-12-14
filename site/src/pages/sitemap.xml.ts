import { docPages } from '../data/docs';

export const prerender = true;

const site = import.meta.env.SITE ?? 'https://adaleks.github.io';
const base = import.meta.env.BASE_URL;
const lastmod = '2026-12-08';

const routes = [
    '/',
    '/playground/',
    '/cheatsheet/',
    '/examples/',
    '/themes/',
    '/docs/getting-started/',
    '/docs/theming/',
    '/docs/patterns/layouts/',
    '/docs/patterns/real-world/',
    '/docs/accessibility/',
    '/docs/modern-css/',
    '/docs/production/',
    '/docs/why-anywhereflex/',
    ...docPages.map((page) => `/docs/${page.slug}/`),
];

export function GET() {
    const urls = routes
        .map((route) => `  <url><loc>${site}${base}${route.replace(/^\//, '')}</loc><lastmod>${lastmod}</lastmod></url>`)
        .join('\n');
    const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
    return new Response(body, {
        headers: { 'Content-Type': 'application/xml; charset=utf-8' },
    });
}
