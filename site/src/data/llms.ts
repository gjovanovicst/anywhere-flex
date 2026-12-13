export const siteSummary =
    'AnywhereFlex is a lightweight, framework-independent CSS utility framework for modern responsive interfaces. It covers flexbox, grid, spacing, sizing, typography, backgrounds, borders, effects, transitions, animations, transforms and interactivity, driven by themeable CSS variables.';

export const guides = [
    {
        title: 'Installation',
        description: 'Install the package, load a theme and choose between compiled CSS or Sass.',
        url: '/docs/getting-started/',
        body: [
            'Install with npm install @anywhere-ui/flex.',
            'Load anywhere-flex.css and themes/any-blue.css. Add themes/any-blue-dark.css and data-theme="dark" for dark mode.',
            'CDN examples are pinned to the current package version.',
            'The package includes the scss/ entry point for spacing, breakpoint and theme customization.',
            'Framework setup examples cover Vite, Angular CLI, React, Vue and plain HTML.',
            'Integration recipes cover standalone layouts and Anywhere UI components with shared theme tokens.',
        ],
    },
    {
        title: 'Theming',
        description: 'Customize colors, surfaces, typography and radius with CSS variables.',
        url: '/docs/theming/',
        body: [
            'Utilities read CSS variables such as --blue-500, --surface-card and --border-radius.',
            'Override the variables after the default theme to create a brand theme.',
            'The documentation site supports light, dark and system modes with data-theme and data-theme-mode.',
        ],
    },
    {
        title: 'Layout Patterns',
        description: 'Copy-ready dashboard, media card, pricing and settings patterns.',
        url: '/docs/patterns/layouts/',
        body: [
            'Dashboard shell combines a responsive sidebar, gap and surface cards.',
            'Media card uses aspect-video, object-cover and line-clamp-2.',
            'Pricing grid uses wrapping flex cards and a consistent gap.',
            'Settings form uses logical inline/block padding and labeled fields for RTL.',
        ],
    },
    {
        title: 'Real-World Patterns',
        description: 'Admin dashboard, responsive navigation, data table, auth form and card grid.',
        url: '/docs/patterns/real-world/',
        body: [
            'The dashboard shell stacks a sidebar on mobile and uses flex for the metric row.',
            'The navigation wraps links and actions without JavaScript.',
            'The data table scrolls horizontally inside a keyboard-focusable region.',
            'The auth form keeps visible labels and focus rings.',
            'The card grid uses a responsive CSS grid with a minimum card width.',
        ],
    },
    {
        title: 'Accessibility',
        description: 'Keyboard, focus, labels, reduced motion, contrast and forced-colors guidance.',
        url: '/docs/accessibility/',
        body: [
            'Use focus-ring with :focus-visible and never remove the outline without an equivalent indicator.',
            'Use sr-only for icon-only control names and sr-only-focusable for skip links.',
            'The library collapses animation and transition durations under prefers-reduced-motion.',
            'Test both themes and forced-colors mode; focus utilities use CanvasText.',
            'Run axe with WCAG 2.1 A/AA tags and complete a keyboard walkthrough.',
        ],
    },
    {
        title: 'Modern CSS',
        description: 'Container queries, scroll snap, text-wrap, native control colors and subgrid.',
        url: '/docs/modern-css/',
        body: [
            'Container queries use container-type-inline-size and cq-sm/md/lg/xl variants.',
            'Scroll snap puts snap-x/y/both on the container and snap-start/end/center on its children.',
            'Text-wrap balance suits headings; pretty suits paragraphs.',
            'Accent and caret colors follow the theme on native controls and text fields.',
            'Subgrid requires a CSS grid parent, not the flexbox .grid helper.',
        ],
    },
    {
        title: 'Production & compatibility',
        description: 'Measure, purge, pin and verify AnywhereFlex before shipping it to production.',
        url: '/docs/production/',
        body: [
            'The minified base CSS is 27.8 KB gzip; the light and dark themes add about 1.2 KB and 1.4 KB.',
            'Purge unused classes after installing the library and safelist runtime-composed class names.',
            'Pin the CDN version and verify the file with a SHA-384 Subresource Integrity hash.',
            'Container queries, :has(), subgrid and logical properties have different browser floors.',
            'Run the production checklist before shipping: pinned version, import order, theme, purge, SRI and responsive accessibility tests.',
        ],
    },
    {
        title: 'Why AnywhereFlex',
        description: 'What the utility layer covers, what stays in component libraries, and how to adopt it.',
        url: '/docs/why-anywhereflex/',
        body: [
            'Utilities cover layout, spacing, sizing, typography, backgrounds, borders, effects and motion.',
            'Dialogs, menus, state and ARIA behavior stay in the component library.',
            'Viewport prefixes and container variants handle responsive composition without JavaScript.',
            'Theming uses CSS variables; Anywhere UI tokens are optional.',
            'Start with Installation, keep complex widgets in components and test accessibility.',
        ],
    },
];

export const tools = [
    {
        title: 'Playground',
        description: 'Combine documented utility classes in a live preview and copy the generated HTML.',
        url: '/playground/',
        body: [
            'Pick classes from the documented palette, switch viewport and theme, and copy the generated HTML.',
            'The URL stores selected classes, viewport and theme for sharing.',
        ],
    },
    {
        title: 'Cheatsheet',
        description: 'Filter all 4,996 classes by name, group or CSS property.',
        url: '/cheatsheet/',
        body: [
            'The cheatsheet is generated from utilities.generated.json.',
            'Filter by class, group or CSS declaration; each row links to its documentation page.',
        ],
    },
    {
        title: 'Examples',
        description: 'Working AnywhereFlex starters for Vite vanilla, React, Vue and Angular.',
        url: '/examples/',
        body: [
            'Each starter imports the published package and uses the same minimal shell.',
            'Commands: npm install, npm run dev and npm run build.',
        ],
    },
    {
        title: 'Theme builder',
        description: 'Tune theme tokens, check WCAG contrast and export the resulting CSS.',
        url: '/themes/',
        body: [
            'Controls cover primary, surface, text, border, radius and font family.',
            'Presets include Any Blue, Slate, Emerald, Amber and High contrast.',
            'The export is a :root block; the dark preview does not export a dark theme.',
        ],
    },
];
