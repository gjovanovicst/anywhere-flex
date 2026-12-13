import { docGroups, docPages } from '../data/docs';
import { guides, siteSummary, tools } from '../data/llms';

export const prerender = true;

const base = import.meta.env.BASE_URL;
const site = import.meta.env.SITE ?? 'https://adaleks.github.io';
const pageUrl = (path: string) => new URL(`${base}${path.replace(/^\//, '')}`, site).href;
const plain = (value: string) => value.replace(/`([^`]+)`/g, '$1').replace(/<[^>]+>/g, '');

export function GET() {
    const guideText = guides
        .map(
            (guide) => `## ${guide.title}

URL: ${pageUrl(guide.url)}
${guide.description}

${guide.body.map((line) => `- ${line}`).join('\n')}
`
        )
        .join('\n');

    const toolText = tools
        .map(
            (tool) => `## ${tool.title}

URL: ${pageUrl(tool.url)}
${tool.description}

${tool.body.map((line) => `- ${line}`).join('\n')}
`
        )
        .join('\n');

    const utilityText = docGroups
        .map((group) => {
            const pages = docPages.filter((page) => page.group === group.id);
            const sections = pages
                .map((page) => {
                    const demos = page.demos
                        .map(
                            (demo) => `### ${demo.title}

${demo.description ? `${demo.description}\n\n` : ''}\`\`\`html
${demo.code}
\`\`\``
                        )
                        .join('\n\n');
                    const notes = page.notes?.length ? `\n\nNotes:\n${page.notes.map((note) => `- ${plain(note)}`).join('\n')}` : '';
                    return `### ${page.title}

URL: ${pageUrl(`/docs/${page.slug}/`)}
${page.description}

${page.intro}

Classes: ${page.classes.join(', ')}
${notes}

${demos}
`;
                })
                .join('\n');

            return `# ${group.label}

${sections}`;
        })
        .join('\n');

    const body = `# AnywhereFlex — full documentation

${siteSummary}

Site: ${pageUrl('/')}
Package: https://www.npmjs.com/package/@anywhere-ui/flex
Source: https://github.com/adaleks/anywhere-flex

${guideText}

${toolText}

${utilityText}
`;

    return new Response(body, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
        },
    });
}
