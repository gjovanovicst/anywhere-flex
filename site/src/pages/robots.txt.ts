export const prerender = true;

const site = 'https://gjovanovicst.github.io';
const base = import.meta.env.BASE_URL;

export function GET() {
    const body = `User-agent: *\nAllow: /\n\nSitemap: ${site}${base}sitemap.xml\n`;
    return new Response(body, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
}
