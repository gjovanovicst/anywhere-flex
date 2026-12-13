import { docPages, docGroups } from '../data/docs';

export const prerender = true;

const guides = [
    {
        title: 'Installation',
        group: 'Getting started',
        description: 'Install AnywhereFlex from npm or load it from a CDN, then add a theme.',
        url: '/docs/getting-started/',
        keywords: ['install', 'npm', 'cdn', 'setup', 'package', 'theme', 'vite', 'angular', 'react', 'vue', 'integration', 'recipes'],
    },
    {
        title: 'Theming',
        group: 'Getting started',
        description: 'Customize colors, surfaces, typography and radius with CSS variables.',
        url: '/docs/theming/',
        keywords: ['theme', 'css variables', 'colors', 'dark mode', 'surface'],
    },
    {
        title: 'Layout Patterns',
        group: 'Getting started',
        description: 'Copy-ready dashboard, media card, pricing and settings patterns built with AnywhereFlex.',
        url: '/docs/patterns/layouts/',
        keywords: ['patterns', 'dashboard', 'media card', 'pricing', 'settings', 'rtl'],
    },
    {
        title: 'Real-World Patterns',
        group: 'Getting started',
        description: 'Admin dashboard, responsive navigation, data table, auth form and card grid.',
        url: '/docs/patterns/real-world/',
        keywords: ['patterns', 'dashboard', 'navigation', 'data table', 'auth', 'cards', 'real world'],
    },
    {
        title: 'Accessibility',
        group: 'Getting started',
        description: 'Keyboard, focus, labels, reduced motion, contrast and forced-colors guidance.',
        url: '/docs/accessibility/',
        keywords: ['accessibility', 'a11y', 'keyboard', 'focus', 'skip link', 'screen reader', 'contrast', 'reduced motion', 'forced colors'],
    },
    {
        title: 'Modern CSS',
        group: 'Getting started',
        description: 'Container queries, scroll snap, text-wrap, native control colors and subgrid.',
        url: '/docs/modern-css/',
        keywords: ['container queries', 'scroll snap', 'text-wrap', 'accent-color', 'caret-color', 'subgrid', 'modern css'],
    },
    {
        title: 'Production & compatibility',
        group: 'Getting started',
        description: 'Measure, purge, pin and verify AnywhereFlex before shipping it to production.',
        url: '/docs/production/',
        keywords: ['production', 'size', 'purge', 'sri', 'cdn', 'browser support', 'compatibility', 'checklist'],
    },
    {
        title: 'Why AnywhereFlex',
        group: 'Getting started',
        description: 'What the utility layer covers, what stays in component libraries, and how to adopt it.',
        url: '/docs/why-anywhereflex/',
        keywords: ['why', 'overview', 'adoption', 'component library', 'utilities', 'theming', 'accessibility'],
    },
    {
        title: 'Playground',
        group: 'Tools',
        description: 'Combine utility classes in a live preview, switch viewport and copy the generated HTML.',
        url: '/playground/',
        keywords: ['playground', 'preview', 'live', 'classes', 'viewport', 'theme', 'html'],
    },
    {
        title: 'Cheatsheet',
        group: 'Tools',
        description: 'Filter all 4,996 classes by class name, group or CSS property.',
        url: '/cheatsheet/',
        keywords: ['cheatsheet', 'classes', 'reference', 'filter', 'css property', 'search'],
    },
    {
        title: 'Examples',
        group: 'Tools',
        description: 'Starter projects for Vite vanilla, React, Vue and Angular.',
        url: '/examples/',
        keywords: ['examples', 'starters', 'vite', 'react', 'vue', 'angular'],
    },
    {
        title: 'Theme builder',
        group: 'Tools',
        description: 'Tune theme tokens, check contrast and export CSS.',
        url: '/themes/',
        keywords: ['theme builder', 'theming', 'tokens', 'colors', 'contrast', 'css export', 'presets'],
    },
];

const pages = docPages.map((page) => ({
    title: page.title,
    group: docGroups.find((group) => group.id === page.group)?.label ?? 'Documentation',
    description: page.description,
    url: `/docs/${page.slug}/`,
    keywords: page.classes.slice(0, 24),
}));

export function GET() {
    return new Response(JSON.stringify([...guides, ...pages]), {
        headers: {
            'Content-Type': 'application/json',
        },
    });
}
