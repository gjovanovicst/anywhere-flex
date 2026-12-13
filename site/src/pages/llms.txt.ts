import { docGroups, docPages } from '../data/docs';
import { guides, siteSummary, tools } from '../data/llms';

export const prerender = true;

const base = import.meta.env.BASE_URL;
const site = import.meta.env.SITE ?? 'https://adaleks.github.io';
const url = (path: string) => new URL(`${base}${path.replace(/^\//, '')}`, site).href;

export function GET() {
    const utilityGroups = docGroups
        .map((group) => {
            const pages = docPages.filter((page) => page.group === group.id);
            return [
                `## ${group.label}`,
                '',
                ...pages.map((page) => `- [${page.title}](${url(`/docs/${page.slug}/`)}): ${page.description}`),
                '',
            ].join('\n');
        })
        .join('\n');

    const body = `# AnywhereFlex

> ${siteSummary}

- Documentation: ${url('/')}
- Source: https://github.com/adaleks/anywhere-flex
- Package: https://www.npmjs.com/package/@anywhere-ui/flex

## Guides

${guides.map((guide) => `- [${guide.title}](${url(guide.url)}): ${guide.description}`).join('\n')}

## Tools

${tools.map((tool) => `- [${tool.title}](${url(tool.url)}): ${tool.description}`).join('\n')}

${utilityGroups}
## Notes

- Every utility page includes a copy-ready demo and a generated class table.
- The full text dump is available at ${url('/llms-full.txt')}.
`;

    return new Response(body, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
        },
    });
}
