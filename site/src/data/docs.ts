export type Demo = {
    title: string;
    description?: string;
    code: string;
};

export type DocPage = {
    slug: string;
    title: string;
    description: string;
    group: string;
    order: number;
    intro: string;
    classes: string[];
    demos: Demo[];
    notes?: string[];
    palette?: 'text' | 'bg' | 'border';
    related?: string[];
};

export type DocGroup = {
    id: string;
    label: string;
    pages: DocPage[];
};

const colors = ['blue', 'green', 'yellow', 'cyan', 'pink', 'indigo', 'teal', 'orange', 'bluegray', 'purple', 'gray'];
const shades = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'];
const spacingScales = ['0', '1', '2', '3', '4', '5', '6', '7', '8'];
const spacingDirections = ['', 't', 'r', 'b', 'l', 'x', 'y'];

const tile = (label: string | number, height = 'h-4rem', extra = '') =>
    `<div class="w-4rem ${height} flex align-items-center justify-content-center bg-blue-700 text-white border-round font-bold m-1 ${extra}">${label}</div>`;

const tileCyan = (label: string | number, height = 'h-4rem', extra = '') =>
    `<div class="w-4rem ${height} flex align-items-center justify-content-center bg-cyan-800 text-white border-round font-bold m-1 ${extra}">${label}</div>`;

const row = (classes: string, count = 3, height = '170px', variant = tile) =>
    `<div class="flex ${classes} w-full" style="height: ${height}">${Array.from({ length: count }, (_, index) => variant(index + 1)).join('')}</div>`;

const paletteClasses = (prefix: string) => colors.flatMap((color) => shades.map((shade) => `${prefix}-${color}-${shade}`));

const paddingClasses = spacingDirections.flatMap((direction) =>
    spacingScales.map((scale) => `p${direction}-${scale}`)
);

const marginClasses = [
    ...spacingDirections.flatMap((direction) => spacingScales.map((scale) => `m${direction}-${scale}`)),
    ...spacingDirections.map((direction) => `m${direction}-auto`),
    ...spacingDirections.flatMap((direction) =>
        spacingScales.slice(1).map((scale) => `-m${direction}-${scale}`)
    ),
];

const gapClasses = [
    ...spacingScales.map((scale) => `gap-${scale}`),
    ...spacingScales.map((scale) => `gap-x-${scale}`),
    ...spacingScales.map((scale) => `gap-y-${scale}`),
];

const aspectClasses = ['aspect-square', 'aspect-video', 'aspect-4x3', 'aspect-21x9', 'aspect-auto'];

const objectFitClasses = [
    'object-contain',
    'object-cover',
    'object-fill',
    'object-none',
    'object-scale-down',
    'object-center',
    'object-top',
    'object-bottom',
    'object-left',
    'object-right',
    'object-top-left',
    'object-top-right',
    'object-bottom-left',
    'object-bottom-right',
];

const lineClampClasses = [
    'truncate',
    ...Array.from({ length: 6 }, (_, index) => `line-clamp-${index + 1}`),
    'line-clamp-none',
];

const textWrapClasses = ['text-wrap-balance', 'text-wrap-pretty', 'text-wrap-wrap', 'text-wrap-nowrap'];
const accentClasses = ['accent-auto', 'accent-primary', 'accent-current', 'accent-transparent'];
const caretClasses = ['caret-auto', 'caret-primary', 'caret-current', 'caret-transparent'];
const scrollSnapClasses = [
    'snap-none',
    'snap-x',
    'snap-y',
    'snap-both',
    'snap-start',
    'snap-end',
    'snap-center',
    'snap-align-none',
    'snap-normal',
    'snap-always',
];
const subgridClasses = ['grid-cols-subgrid', 'grid-rows-subgrid'];
const containerQueryUtilities = [
    'block',
    'flex',
    'hidden',
    'inline',
    'inline-flex',
    'flex-row',
    'flex-column',
    'flex-wrap',
    'flex-nowrap',
    'align-items-start',
    'align-items-center',
    'align-items-end',
    'justify-content-start',
    'justify-content-center',
    'justify-content-end',
    'justify-content-between',
    'gap-0',
    'gap-2',
    'gap-4',
    'gap-6',
    'w-full',
    'w-auto',
    'p-0',
    'p-2',
    'p-4',
];
const containerClasses = [
    'container-type-inline-size',
    'container-type-size',
    'container-type-normal',
    'container-name-card',
    'container-name-sidebar',
    'container-name-main',
    ...['sm', 'md', 'lg', 'xl'].flatMap((breakpoint) =>
        containerQueryUtilities.map((name) => 'cq-' + breakpoint + ':' + name)
    ),
];

const logicalSpacingClasses = ['m-inline', 'm-block', 'p-inline', 'p-block'].flatMap((prefix) =>
    spacingScales.map((scale) => `${prefix}-${scale}`)
);
const logicalInsetClasses = ['inset-inline', 'inset-block'].flatMap((prefix) =>
    ['0', '50', '100', 'auto'].map((value) => `${prefix}-${value}`)
);
const logicalClasses = [...logicalSpacingClasses, ...logicalInsetClasses];

const screenReaderClasses = ['sr-only', 'not-sr-only', 'sr-only-focusable'];
const focusRingClasses = ['focus-ring', 'focus-ring-inset', 'focus-ring-contrast', 'focus-ring-none'];

const demoPortrait =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='600'%3E%3Crect width='300' height='600' fill='%23cffafe'/%3E%3Ccircle cx='150' cy='180' r='80' fill='%230e7490'/%3E%3Cpath d='M0 480 100 320 190 470 240 400 300 500V600H0Z' fill='%23155e75'/%3E%3C/svg%3E";

const widthClasses = [
    'w-full',
    'w-screen',
    'w-auto',
    'w-min',
    'w-max',
    ...Array.from({ length: 12 }, (_, index) => `w-${index + 1}`),
    ...Array.from({ length: 30 }, (_, index) => `w-${index + 1}rem`),
];

const heightClasses = [
    'h-full',
    'h-screen',
    'h-auto',
    ...Array.from({ length: 30 }, (_, index) => `h-${index + 1}rem`),
];

const borderWidths = ['none', '1', '2', '3'];
const borderDirections = ['', 'top', 'right', 'bottom', 'left', 'x', 'y'];
const borderWidthClasses = borderDirections.flatMap((direction) =>
    borderWidths.map((width) => (direction ? `border-${direction}-${width}` : `border-${width}`))
);

const page = (data: DocPage): DocPage => data;

const layout: DocPage[] = [
    page({
        slug: 'layout/display',
        title: 'Display',
        description: 'Control how an element participates in the document flow — block, inline, flex or hidden.',
        group: 'layout',
        order: 1,
        intro: 'Display utilities map directly to the CSS display property. Use the responsive prefixes to switch layout at a breakpoint without writing a media query.',
        classes: ['hidden', 'block', 'inline', 'inline-block', 'flex', 'inline-flex'],
        demos: [
            {
                title: 'Block vs inline',
                description: 'Block elements take the full row; inline elements sit next to each other.',
                code: `<div class="w-full">
  <div class="block p-2 mb-2 bg-blue-100 text-gray-900 border-round">block</div>
  <span class="inline p-2 bg-green-100 text-gray-900 border-round">inline</span>
  <span class="inline p-2 bg-green-100 text-gray-900 border-round">inline</span>
</div>`,
            },
            {
                title: 'Flex containers',
                description: 'Switch a container to flex at the md breakpoint.',
                code: `<div class="flex flex-column md:flex-row w-full">
  ${tile(1)}
  ${tileCyan(2)}
  ${tile(3)}
</div>`,
            },
        ],
        notes: ['Every display utility is responsive: `sm:`, `md:`, `lg:` and `xl:` variants are generated automatically.'],
    }),
    page({
        slug: 'layout/overflow',
        title: 'Overflow',
        description: 'Clip, scroll or reveal content that is larger than its container.',
        group: 'layout',
        order: 2,
        intro: 'Overflow utilities set what happens when content does not fit. Use the axis-specific classes when only one direction should scroll.',
        classes: [
            'overflow-auto',
            'overflow-hidden',
            'overflow-visible',
            'overflow-scroll',
            'overflow-x-auto',
            'overflow-x-hidden',
            'overflow-x-visible',
            'overflow-x-scroll',
            'overflow-y-auto',
            'overflow-y-hidden',
            'overflow-y-visible',
            'overflow-y-scroll',
        ],
        demos: [
            {
                title: 'Auto overflow',
                description: 'The container scrolls only when the content is larger.',
                code: `<div class="w-12rem h-6rem overflow-auto border-round surface-card p-2">
  <div class="w-20rem h-3rem bg-blue-100 border-round mb-2"></div>
  <div class="w-20rem h-3rem bg-blue-200 border-round"></div>
</div>`,
            },
            {
                title: 'Hidden overflow',
                description: 'Anything outside the box is clipped.',
                code: `<div class="w-12rem h-6rem overflow-hidden border-round surface-card p-2">
  <div class="w-20rem h-3rem bg-cyan-100 border-round mb-2"></div>
  <div class="w-20rem h-3rem bg-cyan-200 border-round"></div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'layout/position',
        title: 'Position',
        description: 'Set static, relative, absolute, fixed or sticky positioning.',
        group: 'layout',
        order: 3,
        intro: 'Position utilities establish the containing block for absolutely positioned children or pin an element to the viewport. Pair them with inset utilities for placement.',
        classes: ['static', 'fixed', 'absolute', 'relative', 'sticky'],
        demos: [
            {
                title: 'Relative parent, absolute child',
                description: 'The parent establishes the coordinate system; the child is placed in the corner.',
                code: `<div class="relative w-full h-10rem surface-card border-round border-1 surface-border">
  <div class="absolute top-0 right-0 m-2 px-2 py-1 bg-blue-700 text-white border-round text-sm font-bold">absolute</div>
  <div class="absolute bottom-0 left-0 m-2 px-2 py-1 bg-cyan-800 text-white border-round text-sm font-bold">bottom-left</div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'layout/top-right-bottom-left',
        title: 'Top / Right / Bottom / Left',
        description: 'Place positioned elements at the edges or center of their container.',
        group: 'layout',
        order: 4,
        intro: 'Inset utilities work with relative, absolute, fixed and sticky elements. Values are 0, 50% and 100%, plus auto.',
        classes: [
            'top-auto', 'top-0', 'top-50', 'top-100',
            'right-auto', 'right-0', 'right-50', 'right-100',
            'bottom-auto', 'bottom-0', 'bottom-50', 'bottom-100',
            'left-auto', 'left-0', 'left-50', 'left-100',
        ],
        demos: [
            {
                title: 'Pin to edges',
                description: 'Combine inset utilities with absolute positioning.',
                code: `<div class="relative w-full h-10rem surface-card border-round border-1 surface-border">
  <div class="absolute top-0 left-0 m-2 px-2 py-1 bg-blue-700 text-white border-round text-sm">top-0 left-0</div>
  <div class="absolute bottom-0 right-0 m-2 px-2 py-1 bg-cyan-800 text-white border-round text-sm">bottom-0 right-0</div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'layout/z-index',
        title: 'Z-Index',
        description: 'Control the stacking order of positioned elements.',
        group: 'layout',
        order: 5,
        intro: 'Z-index only applies to positioned elements. Use the smallest value that solves the stacking problem and keep layers close together.',
        classes: ['z-auto', 'z-0', 'z-1', 'z-2', 'z-3', 'z-4', 'z-5'],
        demos: [
            {
                title: 'Overlapping cards',
                description: 'The cyan card sits above the blue cards because it has a higher z-index.',
                code: `<div class="relative w-full h-10rem">
  <div class="absolute top-0 left-0 w-8rem h-6rem bg-blue-300 border-round shadow-1"></div>
  <div class="absolute w-8rem h-6rem bg-blue-500 border-round shadow-2" style="top: 1rem; left: 1.5rem"></div>
  <div class="absolute w-8rem h-6rem bg-cyan-500 border-round shadow-3 z-2" style="top: 2rem; left: 3rem"></div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'layout/logical-properties',
        title: 'Logical Properties',
        description: 'Use margin, padding and inset utilities that follow the document direction.',
        group: 'layout',
        order: 6,
        intro: 'Logical properties describe the start and end of a line instead of the physical left and right. Use the inline axis for horizontal writing and the block axis for vertical flow; the same classes flip automatically in RTL.',
        classes: logicalClasses,
        demos: [
            {
                title: 'Inline and block spacing',
                description: 'The same p-inline and m-inline classes produce a mirrored layout in RTL.',
                code: `<div class="w-full">
  <div class="p-inline-4 p-block-2 m-inline-2 bg-blue-100 text-gray-900 border-round text-sm">LTR: p-inline-4 p-block-2 m-inline-2</div>
  <div dir="rtl" class="p-inline-4 p-block-2 m-inline-2 bg-cyan-100 text-gray-900 border-round text-sm mt-2">RTL: same classes</div>
</div>`,
            },
            {
                title: 'Logical insets',
                description: 'inset-inline spans the inline edges; inset-block spans the block edges.',
                code: `<div class="relative h-12rem surface-100 border-round overflow-hidden">
  <div class="absolute inset-inline-0 top-0 p-2 bg-blue-700 text-white text-sm">inset-inline-0</div>
  <div class="absolute inset-block-0 left-0 w-2rem bg-cyan-500"></div>
</div>
<div dir="rtl" class="relative h-8rem surface-100 border-round overflow-hidden mt-2">
  <div class="absolute inset-inline-0 top-0 p-2 bg-blue-700 text-white text-sm">RTL inset-inline-0</div>
</div>`,
            },
        ],
        notes: ['Logical utilities follow the writing mode: inline is the text direction and block is the flow direction. Use them instead of duplicating left and right rules for RTL.', 'See the <a href="../../patterns/layouts/">layout patterns guide</a> for complete examples.'],
    }),
];

const flexbox: DocPage[] = [
    page({
        slug: 'flexbox/flex-direction',
        title: 'Flex Direction',
        description: 'Set the direction of the main axis in a flex container.',
        group: 'flexbox',
        order: 1,
        intro: 'Flex direction controls whether items flow horizontally or vertically. The reverse variants flip the visual order without changing the DOM.',
        classes: ['flex-row', 'flex-row-reverse', 'flex-column', 'flex-column-reverse'],
        demos: [
            { title: 'Row', code: row('flex-row') },
            { title: 'Column', code: row('flex-column', 3, '260px') },
            { title: 'Row reverse', code: row('flex-row-reverse') },
        ],
    }),
    page({
        slug: 'flexbox/flex-wrap',
        title: 'Flex Wrap',
        description: 'Allow flex items to wrap onto multiple lines.',
        group: 'flexbox',
        order: 2,
        intro: 'By default flex items shrink to fit one line. Use flex-wrap when items should keep their width and flow onto a new line.',
        classes: ['flex-wrap', 'flex-wrap-reverse', 'flex-nowrap'],
        demos: [
            {
                title: 'Wrap',
                description: 'Resize the container to see items move to the next line.',
                code: `<div class="flex flex-wrap w-full">
  ${Array.from({ length: 8 }, (_, index) => tile(index + 1, 'h-3rem')).join('\n  ')}
</div>`,
            },
        ],
    }),
    page({
        slug: 'flexbox/flex',
        title: 'Flex',
        description: 'Set the flex shorthand for growing, shrinking and sizing items.',
        group: 'flexbox',
        order: 3,
        intro: 'The flex shorthand is the fastest way to distribute space. Use flex-1 for equal widths, flex-auto to size from content, and flex-none to keep an item fixed.',
        classes: ['flex-1', 'flex-auto', 'flex-initial', 'flex-none'],
        demos: [
            {
                title: 'Equal widths',
                code: `<div class="flex w-full">
  <div class="flex-1 m-1 p-2 bg-blue-700 text-white border-round text-center">flex-1</div>
  <div class="flex-1 m-1 p-2 bg-cyan-800 text-white border-round text-center">flex-1</div>
  <div class="flex-1 m-1 p-2 bg-blue-700 text-white border-round text-center">flex-1</div>
</div>`,
            },
            {
                title: 'Fixed and auto',
                description: 'flex-none keeps its content width; flex-auto absorbs the remaining space.',
                code: `<div class="flex w-full">
  <div class="flex-none m-1 p-2 bg-blue-700 text-white border-round">flex-none</div>
  <div class="flex-auto m-1 p-2 bg-cyan-800 text-white border-round">flex-auto</div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'flexbox/flex-grow',
        title: 'Flex Grow',
        description: 'Control how much of the available space an item receives.',
        group: 'flexbox',
        order: 4,
        intro: 'Flex grow defines how leftover space is distributed. A value of 0 keeps the item at its natural size; 1 lets it grow.',
        classes: ['flex-grow-0', 'flex-grow-1'],
        demos: [
            {
                title: 'One item grows',
                code: `<div class="flex w-full">
  ${tile('0', 'h-4rem', 'flex-grow-0')}
  ${tile('1', 'h-4rem', 'flex-grow-1')}
  ${tile('0', 'h-4rem', 'flex-grow-0')}
</div>`,
            },
        ],
    }),
    page({
        slug: 'flexbox/flex-shrink',
        title: 'Flex Shrink',
        description: 'Control whether an item is allowed to shrink when space is tight.',
        group: 'flexbox',
        order: 5,
        intro: 'Flex shrink is useful for preserving sidebars, avatars or action buttons while the main content shrinks.',
        classes: ['flex-shrink-0', 'flex-shrink-1'],
        demos: [
            {
                title: 'Keep an item fixed',
                code: `<div class="flex w-full">
  <div class="flex-shrink-0 w-10rem m-1 p-2 bg-blue-700 text-white border-round">Do not shrink</div>
  <div class="flex-shrink-1 flex-1 m-1 p-2 bg-cyan-800 text-white border-round">This item shrinks</div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'flexbox/order',
        title: 'Order',
        description: 'Change the visual order of flex items without changing the markup.',
        group: 'flexbox',
        order: 6,
        intro: 'Order is best used for small visual adjustments. Keep the DOM order meaningful for keyboard and screen-reader users.',
        classes: ['flex-order-0', 'flex-order-1', 'flex-order-2', 'flex-order-3', 'flex-order-4', 'flex-order-5', 'flex-order-6'],
        demos: [
            {
                title: 'Move the first item last',
                code: `<div class="flex w-full">
  ${tile('1', 'h-4rem', 'flex-order-3')}
  ${tile('2', 'h-4rem', 'flex-order-1')}
  ${tile('3', 'h-4rem', 'flex-order-2')}
</div>`,
            },
        ],
    }),
    page({
        slug: 'flexbox/justify-content',
        title: 'Justify Content',
        description: 'Distribute flex items along the main axis.',
        group: 'flexbox',
        order: 7,
        intro: 'Justify content moves the whole group of items. Use it for spacing between a logo and navigation, or to center a single card.',
        classes: [
            'justify-content-start',
            'justify-content-end',
            'justify-content-center',
            'justify-content-between',
            'justify-content-around',
            'justify-content-evenly',
        ],
        demos: [
            { title: 'Space between', code: row('justify-content-between') },
            { title: 'Center', code: row('justify-content-center') },
            { title: 'Space evenly', code: row('justify-content-evenly') },
        ],
    }),
    page({
        slug: 'flexbox/align-content',
        title: 'Align Content',
        description: 'Distribute wrapped lines inside a multi-line flex container.',
        group: 'flexbox',
        order: 8,
        intro: 'Align content only has an effect when flex-wrap creates more than one line. Use it to space rows inside a gallery or tag cloud.',
        classes: [
            'align-content-start',
            'align-content-end',
            'align-content-center',
            'align-content-between',
            'align-content-around',
            'align-content-evenly',
        ],
        demos: [
            {
                title: 'Space between rows',
                code: `<div class="flex flex-wrap align-content-between w-full" style="height: 240px">
  ${Array.from({ length: 8 }, (_, index) => tile(index + 1, 'h-3rem')).join('\n  ')}
</div>`,
            },
        ],
    }),
    page({
        slug: 'flexbox/align-items',
        title: 'Align Items',
        description: 'Align flex items along the cross axis.',
        group: 'flexbox',
        order: 9,
        intro: 'Align items is the usual way to vertically center items in a row. Stretch is the default and makes items fill the cross axis.',
        classes: [
            'align-items-stretch',
            'align-items-start',
            'align-items-center',
            'align-items-end',
            'align-items-baseline',
        ],
        demos: [
            {
                title: 'Center',
                code: `<div class="flex align-items-center w-full" style="height: 180px">
  ${tile(1, 'h-3rem')}
  ${tileCyan(2, 'h-6rem')}
  ${tile(3, 'h-4rem')}
</div>`,
            },
            {
                title: 'Start',
                code: `<div class="flex align-items-start w-full" style="height: 180px">
  ${tile(1, 'h-3rem')}
  ${tileCyan(2, 'h-6rem')}
  ${tile(3, 'h-4rem')}
</div>`,
            },
        ],
    }),
    page({
        slug: 'flexbox/align-self',
        title: 'Align Self',
        description: 'Override the cross-axis alignment for a single flex item.',
        group: 'flexbox',
        order: 10,
        intro: 'Align self is useful when one item needs to leave the alignment set by its parent, such as a badge that sits at the top of a row.',
        classes: [
            'align-self-auto',
            'align-self-start',
            'align-self-end',
            'align-self-center',
            'align-self-stretch',
            'align-self-baseline',
        ],
        demos: [
            {
                title: 'One item aligns to the top',
                code: `<div class="flex align-items-center w-full" style="height: 180px">
  ${tile(1, 'h-3rem')}
  ${tileCyan(2, 'h-3rem', 'align-self-start')}
  ${tile(3, 'h-4rem')}
</div>`,
            },
        ],
    }),
];

const grid: DocPage[] = [
    page({
        slug: 'grid/grid-system',
        title: 'Grid System',
        description: 'A flexible 12-column layout built on flexbox.',
        group: 'grid',
        order: 1,
        intro: 'The grid is a flexbox-based 12-column system with gutters, offsets, nesting and responsive column widths. It works well for page layouts and card grids.',
        classes: [
            'grid', 'grid-nogutter', 'col', 'col-fixed',
            ...Array.from({ length: 12 }, (_, index) => `col-${index + 1}`),
            ...Array.from({ length: 13 }, (_, index) => `col-offset-${index}`),
        ],
        demos: [
            {
                title: 'Three equal columns',
                code: `<div class="grid w-full">
  <div class="col-12 md:col-4"><div class="p-3 bg-blue-700 text-white border-round text-center">col-12 md:col-4</div></div>
  <div class="col-12 md:col-4"><div class="p-3 bg-cyan-800 text-white border-round text-center">col-12 md:col-4</div></div>
  <div class="col-12 md:col-4"><div class="p-3 bg-blue-700 text-white border-round text-center">col-12 md:col-4</div></div>
</div>`,
            },
            {
                title: 'Offset',
                code: `<div class="grid w-full">
  <div class="col-6 col-offset-3"><div class="p-3 bg-cyan-800 text-white border-round text-center">col-6 col-offset-3</div></div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'grid/form-layout',
        title: 'Form Layout',
        description: 'Consistent field spacing, labels and inline form groups.',
        group: 'grid',
        order: 2,
        intro: 'Form layout classes provide predictable spacing between fields and labels. They are structural helpers rather than visual form controls, so they work with any input styling.',
        classes: ['field', 'formgroup-inline', 'field-checkbox', 'field-radiobutton'],
        demos: [
            {
                title: 'Stacked fields',
                code: `<div class="w-full">
  <div class="field">
    <label for="demo-name">Name</label>
    <input id="demo-name" class="inputfield w-full" value="Ada Lovelace" />
  </div>
  <div class="field">
    <label for="demo-email">Email</label>
    <input id="demo-email" class="inputfield w-full" value="ada@example.com" />
    <small class="block mt-1 text-sm text-gray-600">We never share your address.</small>
  </div>
</div>`,
            },
            {
                title: 'Inline group',
                code: `<div class="formgroup-inline w-full">
  <div class="field">
    <label for="demo-search">Search</label>
    <input id="demo-search" class="inputfield" placeholder="Utility name" />
  </div>
  <div class="field-checkbox">
    <input id="demo-check" type="checkbox" checked />
    <label for="demo-check">Include deprecated</label>
  </div>
</div>`,
            },
        ],
        notes: [
            'The `.inputfield` class is part of the documentation shell, not the utility library. Use your own form control styles in production.',
            '`formgrid` is a modifier used together with `.grid`; it does not emit styles on its own. Combine them as `class="formgrid grid"`.',
        ],
    }),
    page({
        slug: 'grid/subgrid',
        title: 'Subgrid',
        description: 'Align nested grid items to the tracks of a parent CSS grid.',
        group: 'grid',
        order: 3,
        intro: 'Subgrid lets a nested grid reuse its parent tracks. The parent must be a CSS grid; the existing .grid class is a flexbox 12-column helper, so use display: grid on a custom parent container.',
        classes: subgridClasses,
        demos: [
            {
                title: 'Column alignment',
                description: 'The nested row spans all three parent columns and its cells align to the parent tracks.',
                code: `<div class="w-full surface-card border-round border-1 surface-border p-3" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0.75rem;">
  <div class="text-xs font-semibold text-primary">Metric</div>
  <div class="text-xs font-semibold text-primary">Q1</div>
  <div class="text-xs font-semibold text-primary">Q2</div>
  <div class="grid-cols-subgrid" style="grid-column:1/-1;gap:0.75rem;">
    <div class="surface-100 p-2 border-round">Revenue</div>
    <div class="surface-100 p-2 border-round">$42k</div>
    <div class="surface-100 p-2 border-round">$51k</div>
  </div>
</div>`,
            },
            {
                title: 'Row alignment',
                description: 'Nested rows can share the parent row tracks instead of guessing their heights.',
                code: `<div class="w-full surface-card border-round border-1 surface-border p-3" style="display:grid;grid-template-rows:auto auto auto;gap:0.5rem;">
  <div class="text-xs font-semibold text-primary">Activity</div>
  <div class="grid-rows-subgrid" style="grid-row:2/-1;gap:0.5rem;">
    <div class="surface-100 p-2 border-round">Build passed</div>
    <div class="surface-100 p-2 border-round">Deploy queued</div>
  </div>
</div>`,
            },
        ],
        notes: ['Subgrid support varies by browser; the utilities include a fallback that keeps the nested element a normal grid. The parent must use CSS grid, not the flexbox .grid helper. Test rows and columns in the browsers you support before relying on exact track alignment. See the <a href="../../modern-css/">modern CSS guide</a> for combined examples.'],
    }),
    page({
        slug: 'grid/container-queries',
        title: 'Container Queries',
        description: 'Make components respond to their container instead of the viewport.',
        group: 'grid',
        order: 4,
        intro: 'Container queries let a component change layout based on its own width. Mark a wrapper with container-type-inline-size, then use cq-sm:, cq-md:, cq-lg: or cq-xl: variants on its children.',
        classes: containerClasses,
        demos: [
            {
                title: 'Narrow and wide containers',
                description: 'Both components start as a column. Only the wide container crosses the 576px container breakpoint and switches to a row.',
                code: `<div class="flex flex-column gap-4 w-full">
  <div class="container-type-inline-size w-14rem p-3 surface-card border-round border-1 surface-border">
    <div class="text-xs font-semibold text-primary mb-2">NARROW</div>
    <div class="flex flex-column gap-2 cq-sm:flex-row cq-sm:align-items-center">
      <span class="p-2 surface-100 border-round">Build</span>
      <span class="p-2 surface-100 border-round">24 passing</span>
    </div>
  </div>
  <div class="w-full overflow-x-auto" tabindex="0" role="region" aria-label="Wide container example">
    <div class="container-type-inline-size container-name-card p-3 surface-card border-round border-1 surface-border" style="width:40rem">
      <div class="text-xs font-semibold text-primary mb-2">WIDE · NAMED CARD</div>
      <div class="flex flex-column gap-2 cq-sm:flex-row cq-sm:align-items-center cq-sm:justify-content-between cq-sm:gap-4">
        <span class="p-2 surface-100 border-round">Build</span>
        <span class="p-2 surface-100 border-round">24 passing</span>
        <span class="p-2 surface-100 border-round">Ready to deploy</span>
      </div>
    </div>
  </div>
</div>`,
            },
            {
                title: 'Container padding step',
                description: 'Container variants can adjust spacing without a viewport media query.',
                code: `<div class="container-type-inline-size w-full p-3 surface-card border-round border-1 surface-border">
  <div class="p-2 cq-md:p-4 surface-100 border-round">
    This panel uses p-2 in a narrow container and p-4 once the container is at least 768px wide.
  </div>
</div>`,
            },
        ],
        notes: ['Container variants use the same 576/768/992/1200 thresholds as viewport variants, but the cq- prefix makes the query scope explicit. Without container query support the base classes still apply; use viewport variants as a fallback. Named containers can be targeted from custom CSS with @container card (...). See the <a href="../../modern-css/">modern CSS guide</a> for combined examples.'],
    }),
];

const spacing: DocPage[] = [
    page({
        slug: 'spacing/padding',
        title: 'Padding',
        description: 'Set padding on all sides or on individual axes and directions.',
        group: 'spacing',
        order: 1,
        intro: 'Padding utilities use a 0–5rem scale. Directional variants cover top, right, bottom, left, horizontal and vertical padding, and every class has responsive prefixes.',
        classes: paddingClasses,
        demos: [
            {
                title: 'All sides',
                description: 'p-2, p-4 and p-6 use progressively larger steps from the spacing scale.',
                code: `<div class="flex flex-wrap w-full">
  <div class="p-2 m-1 surface-card border-round border-1 surface-border text-sm">p-2</div>
  <div class="p-4 m-1 surface-card border-round border-1 surface-border text-sm">p-4</div>
  <div class="p-6 m-1 surface-card border-round border-1 surface-border text-sm">p-6</div>
</div>`,
            },
            {
                title: 'Axis and direction',
                code: `<div class="w-full p-3 surface-card border-round border-1 surface-border">
  <div class="px-4 py-2 bg-blue-700 text-white border-round text-sm">px-4 py-2</div>
  <div class="pt-4 pl-6 mt-2 bg-cyan-800 text-white border-round text-sm">pt-4 pl-6</div>
</div>`,
            },
        ],
        notes: ['Scale: 0, 0.25, 0.5, 1, 1.5, 2, 3, 4 and 5rem. Responsive prefixes are generated for every class.'],
    }),
    page({
        slug: 'spacing/margin',
        title: 'Margin',
        description: 'Set margin on all sides, individual directions, or automatically.',
        group: 'spacing',
        order: 2,
        intro: 'Margin utilities share the padding scale and add auto and negative values. Auto margins are useful for pushing a flex item to one side.',
        classes: marginClasses,
        demos: [
            {
                title: 'Spacing between cards',
                code: `<div class="flex flex-wrap w-full">
  <div class="m-2 p-3 surface-card border-round border-1 surface-border text-sm">m-2</div>
  <div class="m-4 p-3 surface-card border-round border-1 surface-border text-sm">m-4</div>
  <div class="m-6 p-3 surface-card border-round border-1 surface-border text-sm">m-6</div>
</div>`,
            },
            {
                title: 'Auto margin',
                description: 'ml-auto pushes the last item to the right edge.',
                code: `<div class="flex align-items-center w-full p-2 surface-card border-round border-1 surface-border">
  <div class="font-bold">Title</div>
  <div class="ml-auto px-2 py-1 bg-blue-700 text-white border-round text-sm">ml-auto</div>
</div>`,
            },
        ],
        notes: ['Negative margins use a leading dash, for example `-mt-2`. Auto margins are available for every direction.'],
    }),
    page({
        slug: 'spacing/gap',
        title: 'Gap',
        description: 'Set the space between flex and grid items with gap, row-gap and column-gap.',
        group: 'spacing',
        order: 3,
        intro: 'Gap utilities set the space between items without adding outer margin. Use gap for both axes, gap-x for columns and gap-y for rows. The scale matches padding and margin, and every class has responsive prefixes.',
        classes: gapClasses,
        demos: [
            {
                title: 'Flex gap',
                description: 'One class spaces every item in the row, including wrapped lines.',
                code: `<div class="flex flex-wrap gap-3 w-full">
  <div class="p-3 bg-blue-700 text-white border-round text-sm">gap-3</div>
  <div class="p-3 bg-cyan-800 text-white border-round text-sm">gap-3</div>
  <div class="p-3 bg-blue-700 text-white border-round text-sm">gap-3</div>
  <div class="p-3 bg-cyan-800 text-white border-round text-sm">gap-3</div>
</div>`,
            },
            {
                title: 'Rows and columns',
                description: 'Use gap-x and gap-y when the horizontal and vertical rhythm should differ.',
                code: `<div class="flex flex-wrap gap-x-4 gap-y-2 w-full">
  <div class="w-10rem p-2 bg-blue-100 text-gray-900 border-round text-sm">gap-x-4</div>
  <div class="w-10rem p-2 bg-cyan-100 text-gray-900 border-round text-sm">gap-x-4</div>
  <div class="w-10rem p-2 bg-blue-100 text-gray-900 border-round text-sm">gap-x-4</div>
  <div class="w-10rem p-2 bg-cyan-100 text-gray-900 border-round text-sm">gap-x-4</div>
  <div class="w-10rem p-2 bg-blue-100 text-gray-900 border-round text-sm">gap-y-2</div>
  <div class="w-10rem p-2 bg-cyan-100 text-gray-900 border-round text-sm">gap-y-2</div>
  <div class="w-10rem p-2 bg-blue-100 text-gray-900 border-round text-sm">gap-y-2</div>
  <div class="w-10rem p-2 bg-cyan-100 text-gray-900 border-round text-sm">gap-y-2</div>
</div>`,
            },
        ],
        notes: ['Gap does not add space around the outside of the container. Use padding or margin on the container when it needs its own inset.', 'See the <a href="../../patterns/layouts/">layout patterns guide</a> for complete examples.'],
    }),
];

const sizing: DocPage[] = [
    page({
        slug: 'sizing/width',
        title: 'Width',
        description: 'Set width using percentages, viewport units, content keywords or rem values.',
        group: 'sizing',
        order: 1,
        intro: 'Width utilities cover full-width layouts, 12 percentage steps, content-based values and a 1–30rem scale for fixed elements.',
        classes: widthClasses,
        demos: [
            {
                title: 'Percentage widths',
                code: `<div class="w-full">
  <div class="w-12 p-2 mb-2 bg-blue-700 text-white border-round text-sm">w-12</div>
  <div class="w-6 p-2 mb-2 bg-cyan-800 text-white border-round text-sm">w-6</div>
  <div class="w-3 p-2 bg-blue-700 text-white border-round text-sm">w-3</div>
</div>`,
            },
            {
                title: 'Rem widths',
                code: `<div class="flex align-items-end">
  <div class="w-6rem h-6rem m-1 bg-blue-500 border-round"></div>
  <div class="w-10rem h-10rem m-1 bg-cyan-500 border-round"></div>
  <div class="w-14rem h-14rem m-1 bg-blue-500 border-round"></div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'sizing/min-width',
        title: 'Min Width',
        description: 'Prevent an element from becoming narrower than a chosen value.',
        group: 'sizing',
        order: 2,
        intro: 'Min width is useful for sidebars, cards and controls that should not collapse. The available values mirror the width keywords.',
        classes: ['min-w-0', 'min-w-full', 'min-w-screen', 'min-w-min', 'min-w-max'],
        demos: [
            {
                title: 'Keep a card readable',
                code: `<div class="flex w-full">
  <div class="w-8rem min-w-min p-3 surface-card border-round border-1 surface-border text-sm">
    min-w-min keeps the content width.
  </div>
  <div class="flex-1"></div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'sizing/max-width',
        title: 'Max Width',
        description: 'Cap an element’s width while allowing it to shrink.',
        group: 'sizing',
        order: 3,
        intro: 'Max width is the usual tool for readable text columns and content containers. It behaves well together with width utilities and auto margins.',
        classes: ['max-w-0', 'max-w-full', 'max-w-screen', 'max-w-min', 'max-w-max'],
        demos: [
            {
                title: 'Content-sized card',
                code: `<div class="w-30rem max-w-min p-3 surface-card border-round border-1 surface-border text-sm">
  max-w-min keeps this card only as wide as its content.
</div>`,
            },
        ],
    }),
    page({
        slug: 'sizing/height',
        title: 'Height',
        description: 'Set height using percentages, viewport units, auto or rem values.',
        group: 'sizing',
        order: 4,
        intro: 'Height utilities mirror the width scale. Use full and screen heights for app shells, and rem values for avatars, charts and controls.',
        classes: heightClasses,
        demos: [
            {
                title: 'Rem heights',
                code: `<div class="flex align-items-end">
  <div class="w-8rem h-4rem m-1 bg-blue-500 border-round"></div>
  <div class="w-8rem h-8rem m-1 bg-cyan-500 border-round"></div>
  <div class="w-8rem h-12rem m-1 bg-blue-500 border-round"></div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'sizing/min-height',
        title: 'Min Height',
        description: 'Guarantee a minimum height for a section or card.',
        group: 'sizing',
        order: 5,
        intro: 'Min height keeps empty states and flexible cards from collapsing. It works well with flex layout and vertical centering.',
        classes: ['min-h-0', 'min-h-full', 'min-h-screen'],
        demos: [
            {
                title: 'Minimum card height',
                code: `<div class="h-10rem">
  <div class="min-h-full flex align-items-center justify-content-center p-3 surface-card border-round border-1 surface-border text-sm">
    Always fills the parent height
  </div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'sizing/max-height',
        title: 'Max Height',
        description: 'Limit how tall an element can grow.',
        group: 'sizing',
        order: 6,
        intro: 'Max height is useful for scrollable lists, code panels and images that should not take over the page.',
        classes: ['max-h-0', 'max-h-full', 'max-h-screen'],
        demos: [
            {
                title: 'Scrollable panel',
                code: `<div class="h-10rem">
  <div class="max-h-full overflow-auto p-3 surface-card border-round border-1 surface-border text-sm">
    <div class="h-8rem bg-blue-100 border-round mb-2"></div>
    <div class="h-8rem bg-cyan-100 border-round"></div>
  </div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'sizing/aspect-ratio',
        title: 'Aspect Ratio',
        description: 'Reserve a consistent width-to-height ratio for media, cards and placeholders.',
        group: 'sizing',
        order: 7,
        intro: 'Aspect ratio utilities keep an element proportional when one dimension is constrained. Pair them with a width utility for media cards, thumbnails and video placeholders, or with a height utility when the height is fixed.',
        classes: aspectClasses,
        demos: [
            {
                title: 'Common ratios',
                description: 'Square avatars, widescreen media and classic photo frames.',
                code: `<div class="flex flex-wrap align-items-end gap-4 w-full">
  <div class="w-8rem aspect-square bg-blue-700 text-white border-round flex align-items-center justify-content-center text-sm">1 / 1</div>
  <div class="w-16rem aspect-video bg-cyan-800 text-white border-round flex align-items-center justify-content-center text-sm">16 / 9</div>
  <div class="w-12rem aspect-4x3 bg-blue-700 text-white border-round flex align-items-center justify-content-center text-sm">4 / 3</div>
</div>`,
            },
            {
                title: 'Wide banner and auto',
                description: 'Use aspect-auto when the content should decide the height.',
                code: `<div class="w-full aspect-21x9 bg-blue-100 text-gray-900 border-round flex align-items-center justify-content-center text-sm mb-3">21 / 9</div>
<div class="w-16rem aspect-auto p-3 surface-card border-round border-1 surface-border text-sm">Content decides the height.</div>`,
            },
        ],
        notes: ['The ratio needs at least one constrained axis. Pair aspect utilities with a width or height class, and use aspect-auto to remove a ratio.', 'See the <a href="../../patterns/layouts/">layout patterns guide</a> for complete examples.'],
    }),
    page({
        slug: 'sizing/object-fit',
        title: 'Object Fit',
        description: 'Frame images and video with object-fit and object-position.',
        group: 'sizing',
        order: 8,
        intro: 'Object fit controls how replaced content fills its box, and object position chooses which part stays visible when the content is cropped. Set a width and height on the image first, then choose a fit and a position.',
        classes: objectFitClasses,
        demos: [
            {
                title: 'Fit modes',
                description: 'Cover crops, contain letterboxes, fill stretches and none keeps the natural size.',
                code: `<div class="flex flex-wrap gap-3 w-full">
  <div class="w-14rem">
    <div class="text-xs font-semibold mb-1">object-cover</div>
    <div class="w-full h-8rem surface-100 border-round overflow-hidden">
      <img class="w-full h-full object-cover" src="${demoPortrait}" alt="Portrait example" />
    </div>
  </div>
  <div class="w-14rem">
    <div class="text-xs font-semibold mb-1">object-contain</div>
    <div class="w-full h-8rem surface-100 border-round overflow-hidden">
      <img class="w-full h-full object-contain" src="${demoPortrait}" alt="Portrait with contain fit" />
    </div>
  </div>
  <div class="w-14rem">
    <div class="text-xs font-semibold mb-1">object-fill</div>
    <div class="w-full h-8rem surface-100 border-round overflow-hidden">
      <img class="w-full h-full object-fill" src="${demoPortrait}" alt="Portrait with fill fit" />
    </div>
  </div>
  <div class="w-14rem">
    <div class="text-xs font-semibold mb-1">object-none</div>
    <div class="w-full h-8rem surface-100 border-round overflow-hidden">
      <img class="w-full h-full object-none" src="${demoPortrait}" alt="Portrait at natural size" />
    </div>
  </div>
  <div class="w-14rem">
    <div class="text-xs font-semibold mb-1">object-scale-down</div>
    <div class="w-full h-8rem surface-100 border-round overflow-hidden">
      <img class="w-full h-full object-scale-down" src="${demoPortrait}" alt="Portrait scaled down" />
    </div>
  </div>
</div>`,
            },
            {
                title: 'Focal position',
                description: 'A portrait image in a landscape frame shows a different crop for each position.',
                code: `<div class="flex flex-wrap gap-3 w-full">
  <div class="w-14rem">
    <div class="text-xs font-semibold mb-1">object-top</div>
    <img class="w-full h-8rem object-cover object-top border-round" src="${demoPortrait}" alt="Portrait cropped to the top" />
  </div>
  <div class="w-14rem">
    <div class="text-xs font-semibold mb-1">object-center</div>
    <img class="w-full h-8rem object-cover object-center border-round" src="${demoPortrait}" alt="Portrait cropped to the center" />
  </div>
  <div class="w-14rem">
    <div class="text-xs font-semibold mb-1">object-bottom</div>
    <img class="w-full h-8rem object-cover object-bottom border-round" src="${demoPortrait}" alt="Portrait cropped to the bottom" />
  </div>
</div>`,
            },
        ],
        notes: ['Object fit only affects replaced content such as img, video and canvas. Pair it with a constrained width and height, and use object-position to choose the visible crop.', 'See the <a href="../../patterns/layouts/">layout patterns guide</a> for complete examples.'],
    }),
];

const typography: DocPage[] = [
    page({
        slug: 'typography/font-size',
        title: 'Font Size',
        description: 'Apply a consistent type scale from 0.75rem to 6rem.',
        group: 'typography',
        order: 1,
        intro: 'Font size utilities use a compact eight-step scale. Combine them with line-height utilities for comfortable reading.',
        classes: [
            'text-xs', 'text-sm', 'text-base', 'text-lg', 'text-xl', 'text-2xl',
            'text-3xl', 'text-4xl', 'text-5xl', 'text-6xl', 'text-7xl', 'text-8xl',
        ],
        demos: [
            {
                title: 'Type scale',
                code: `<div class="w-full">
  <div class="text-xs">text-xs · 0.75rem</div>
  <div class="text-base">text-base · 1rem</div>
  <div class="text-2xl font-bold">text-2xl · 1.5rem</div>
  <div class="text-4xl font-bold">text-4xl · 2rem</div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'typography/font-weight',
        title: 'Font Weight',
        description: 'Set font weight from light to bold.',
        group: 'typography',
        order: 2,
        intro: 'Weight utilities rely on the weights available in your font. Load the 300–700 range to get the full set.',
        classes: ['font-light', 'font-normal', 'font-medium', 'font-semibold', 'font-bold'],
        demos: [
            {
                title: 'Weights',
                code: `<div class="w-full">
  <div class="font-light text-xl">font-light</div>
  <div class="font-normal text-xl">font-normal</div>
  <div class="font-medium text-xl">font-medium</div>
  <div class="font-semibold text-xl">font-semibold</div>
  <div class="font-bold text-xl">font-bold</div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'typography/font-style',
        title: 'Font Style',
        description: 'Apply italic text.',
        group: 'typography',
        order: 3,
        intro: 'Font style currently exposes a single italic utility. It is intentionally small: use it for emphasis, not for entire paragraphs.',
        classes: ['font-italic'],
        demos: [
            {
                title: 'Italic',
                code: `<p class="w-full text-lg">This sentence has an <span class="font-italic">italic phrase</span> inside it.</p>`,
            },
        ],
    }),
    page({
        slug: 'typography/text-color',
        title: 'Text Color',
        description: 'Apply palette, surface, primary and transparent text colors.',
        group: 'typography',
        order: 4,
        intro: 'Text colors map to the theme’s CSS variables. The same palette works in light and dark mode when the theme provides matching variables.',
        palette: 'text',
        classes: ['text-primary', 'text-white', 'text-black-alpha-90', 'text-white-alpha-50', 'text-black-alpha-50', 'text-900'],
        demos: [
            {
                title: 'Palette',
                code: `<div class="w-full text-lg">
  <div class="text-blue-500 font-semibold">text-blue-500</div>
  <div class="text-cyan-500 font-semibold">text-cyan-500</div>
  <div class="text-green-600 font-semibold">text-green-600</div>
  <div class="text-orange-500 font-semibold">text-orange-500</div>
</div>`,
            },
        ],
        notes: ['Use the five-step palette board below to inspect every shade. The class name is shown under each swatch.'],
    }),
    page({
        slug: 'typography/text-align',
        title: 'Text Align',
        description: 'Align text to the left, right, center or justify it.',
        group: 'typography',
        order: 5,
        intro: 'Text align utilities are responsive, so a heading can be centered on mobile and left-aligned on desktop.',
        classes: ['text-left', 'text-center', 'text-right', 'text-justify'],
        demos: [
            {
                title: 'Alignment',
                code: `<div class="w-full">
  <p class="text-left">Left aligned text.</p>
  <p class="text-center">Centered text.</p>
  <p class="text-right">Right aligned text.</p>
  <p class="text-justify">Justified text distributes the words evenly across the full line width.</p>
</div>`,
            },
        ],
    }),
    page({
        slug: 'typography/text-decoration',
        title: 'Text Decoration',
        description: 'Underline text, strike it through or remove decoration from links.',
        group: 'typography',
        order: 6,
        intro: 'Decoration utilities are most often used on links and highlighted values. They are not responsive by default.',
        classes: ['underline', 'line-through', 'no-underline'],
        demos: [
            {
                title: 'Decoration',
                code: `<div class="w-full text-lg">
  <div class="underline">underline</div>
  <div class="line-through">line-through</div>
  <span class="no-underline text-primary">no-underline link</span>
</div>`,
            },
        ],
    }),
    page({
        slug: 'typography/text-overflow',
        title: 'Text Overflow',
        description: 'Clip overflowing text or render it with an ellipsis.',
        group: 'typography',
        order: 7,
        intro: 'Ellipsis works together with the white-space-nowrap utility and a constrained width. Without both, the text has no reason to overflow.',
        classes: ['text-overflow-clip', 'text-overflow-ellipsis'],
        demos: [
            {
                title: 'Ellipsis',
                code: `<div class="w-full">
  <div class="w-12rem white-space-nowrap text-overflow-ellipsis overflow-hidden text-sm">A very long label that should end with an ellipsis</div>
  <div class="w-12rem white-space-nowrap text-overflow-clip overflow-hidden text-sm mt-2">A very long label that is clipped</div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'typography/text-transform',
        title: 'Text Transform',
        description: 'Change the capitalization of text.',
        group: 'typography',
        order: 8,
        intro: 'Text transform is useful for labels and table headers. Remember that the underlying content remains unchanged for screen readers.',
        classes: ['lowercase', 'uppercase', 'capitalize'],
        demos: [
            {
                title: 'Transform',
                code: `<div class="w-full">
  <div class="lowercase">LOWERCASE LABEL</div>
  <div class="uppercase">uppercase label</div>
  <div class="capitalize">capitalize each word</div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'typography/line-height',
        title: 'Line Height',
        description: 'Set the vertical rhythm of text.',
        group: 'typography',
        order: 9,
        intro: 'Line height utilities range from tight headings to relaxed body copy. They are not responsive by default.',
        classes: ['line-height-1', 'line-height-2', 'line-height-3', 'line-height-4'],
        demos: [
            {
                title: 'Line height',
                code: `<div class="w-full">
  <p class="line-height-1">Tight line height is useful for large display headings.</p>
  <p class="line-height-3">Relaxed line height is comfortable for paragraphs of body copy.</p>
</div>`,
            },
        ],
    }),
    page({
        slug: 'typography/whitespace',
        title: 'Whitespace',
        description: 'Prevent text from wrapping or restore normal wrapping.',
        group: 'typography',
        order: 10,
        intro: 'Whitespace utilities are usually paired with overflow and text-overflow to build chips, breadcrumbs and single-line labels.',
        classes: ['white-space-normal', 'white-space-nowrap'],
        demos: [
            {
                title: 'No wrap',
                code: `<div class="w-12rem overflow-hidden text-overflow-ellipsis white-space-nowrap p-2 bg-blue-100 text-gray-900 border-round text-sm">A single line that never wraps</div>`,
            },
        ],
    }),
    page({
        slug: 'typography/list-style-type',
        title: 'List Style Type',
        description: 'Choose disc, decimal or no marker for lists.',
        group: 'typography',
        order: 11,
        intro: 'List style utilities let you restore disc or decimal markers on a reset list, or remove markers for navigation and menus.',
        classes: ['list-none', 'list-disc', 'list-decimal'],
        demos: [
            {
                title: 'Markers',
                code: `<div class="w-full">
  <ul class="list-disc pl-4"><li>Disc item</li><li>Disc item</li></ul>
  <ul class="list-decimal pl-4"><li>Decimal item</li><li>Decimal item</li></ul>
  <ul class="list-none"><li>No marker</li></ul>
</div>`,
            },
        ],
    }),
    page({
        slug: 'typography/line-clamp',
        title: 'Line Clamp',
        description: 'Truncate text to a single line or a fixed number of lines.',
        group: 'typography',
        order: 12,
        intro: 'Line clamp limits text to a fixed number of lines and adds an ellipsis. Use truncate for one-line labels and line-clamp-1 through line-clamp-6 for cards, tables and previews where the copy should stay compact.',
        classes: lineClampClasses,
        demos: [
            {
                title: 'Single line',
                description: 'truncate keeps the text on one line and adds an ellipsis when the container is too narrow.',
                code: `<div class="w-16rem p-3 surface-card border-round border-1 surface-border">
  <div class="text-xs font-semibold mb-1">Activity</div>
  <div class="truncate">A long activity label that should stay on one line</div>
</div>`,
            },
            {
                title: 'Multiple lines',
                description: 'Clamp a summary to two or three lines, then compare it with line-clamp-none.',
                code: `<div class="w-16rem p-3 surface-card border-round border-1 surface-border">
  <p class="line-clamp-2 text-sm">Build a compact activity feed with a summary that stays readable without pushing the next card below the fold.</p>
  <p class="line-clamp-3 text-sm mt-2">A three-line clamp is useful when the card has a little more room but the copy should still end with an ellipsis.</p>
  <p class="line-clamp-none text-sm mt-2">Use line-clamp-none when the full text should be visible again.</p>
</div>`,
            },
        ],
        notes: ['truncate is single-line only. The multi-line utilities use the -webkit-box implementation for broad browser support and include overflow hidden. Use line-clamp-none to restore normal flow.', 'See the <a href="../../patterns/layouts/">layout patterns guide</a> for complete examples.'],
    }),
    page({
        slug: 'typography/text-wrap',
        title: 'Text Wrap',
        description: 'Improve wrapping for headings, paragraphs and compact UI copy.',
        group: 'typography',
        order: 13,
        intro: 'Text wrap utilities map to the modern text-wrap property. Use balance for short headings, pretty for paragraphs, and nowrap only when the text must stay on one line.',
        classes: textWrapClasses,
        demos: [
            {
                title: 'Balanced heading',
                description: 'Balance avoids an orphaned word in a short heading. Compare it with the default wrapping below.',
                code: `<div class="flex flex-wrap gap-3 w-full">
  <div class="w-18rem p-3 surface-card border-round border-1 surface-border">
    <div class="text-xs font-semibold text-primary mb-1">BALANCED</div>
    <h3 class="text-wrap-balance text-xl font-bold">Ship a layout that works anywhere</h3>
  </div>
  <div class="w-18rem p-3 surface-card border-round border-1 surface-border">
    <div class="text-xs font-semibold text-primary mb-1">DEFAULT</div>
    <h3 class="text-xl font-bold">Ship a layout that works anywhere</h3>
  </div>
</div>`,
            },
            {
                title: 'Pretty paragraph',
                description: 'Pretty is designed for body copy; nowrap is useful for short labels but should not hide long text.',
                code: `<div class="w-20rem p-3 surface-card border-round border-1 surface-border">
  <p class="text-wrap-pretty text-sm">A compact card reads more comfortably when the last line avoids a single lonely word and the paragraph keeps a steady rhythm.</p>
  <p class="text-wrap-nowrap text-sm mt-2">This label stays on one line.</p>
</div>`,
            },
        ],
        notes: ['These utilities are progressive enhancements: browsers that do not support text-wrap keep their normal wrapping. Avoid text-wrap-nowrap on long content; use truncate or line-clamp when the copy must stay compact. See the <a href="../../modern-css/">modern CSS guide</a> for combined examples.'],
    }),
];

const background: DocPage[] = [
    page({
        slug: 'background/background-color',
        title: 'Background Color',
        description: 'Apply palette, surface, primary and transparent backgrounds.',
        group: 'background',
        order: 1,
        intro: 'Background colors use the same palette as text and border colors. Pair a background with a contrasting text color.',
        palette: 'bg',
        classes: ['bg-primary', 'bg-white', 'bg-transparent', 'bg-blue-500', 'bg-cyan-500', 'bg-green-500'],
        demos: [
            {
                title: 'Color cards',
                code: `<div class="grid w-full">
  <div class="col-12 md:col-4"><div class="p-3 bg-blue-500 text-gray-900 border-round">bg-blue-500</div></div>
  <div class="col-12 md:col-4"><div class="p-3 bg-cyan-500 text-gray-900 border-round">bg-cyan-500</div></div>
  <div class="col-12 md:col-4"><div class="p-3 bg-green-500 text-gray-900 border-round">bg-green-500</div></div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'background/background-repeat',
        title: 'Background Repeat',
        description: 'Control how a background image tiles.',
        group: 'background',
        order: 2,
        intro: 'Repeat utilities are useful for patterns, textures and decorative backgrounds. They are responsive by default.',
        classes: ['bg-repeat', 'bg-no-repeat', 'bg-repeat-x', 'bg-repeat-y', 'bg-repeat-round', 'bg-repeat-space'],
        demos: [
            {
                title: 'Repeat',
                code: `<div class="w-full h-8rem bg-repeat border-round" style="background-image: radial-gradient(circle, #93c5fd 1px, transparent 1px); background-size: 12px 12px;"></div>`,
            },
        ],
    }),
    page({
        slug: 'background/background-size',
        title: 'Background Size',
        description: 'Scale a background image to cover, contain or its natural size.',
        group: 'background',
        order: 3,
        intro: 'Background size is usually paired with background position when framing a hero image or media card.',
        classes: ['bg-auto', 'bg-cover', 'bg-contain'],
        demos: [
            {
                title: 'Cover',
                code: `<div class="w-full h-10rem bg-cover bg-center border-round" style="background-image: linear-gradient(135deg, #2563eb, #06b6d4);"></div>`,
            },
        ],
    }),
    page({
        slug: 'background/background-position',
        title: 'Background Position',
        description: 'Place a background image at a corner, edge or the center.',
        group: 'background',
        order: 4,
        intro: 'Background position works with all the usual keywords and pairs naturally with background size.',
        classes: ['bg-bottom', 'bg-center', 'bg-left', 'bg-left-bottom', 'bg-left-top', 'bg-right', 'bg-right-bottom', 'bg-right-top', 'bg-top'],
        demos: [
            {
                title: 'Positions',
                code: `<div class="grid w-full">
  <div class="col-6"><div class="h-6rem bg-no-repeat bg-left-top border-round" style="background-image: linear-gradient(135deg, #2563eb, #06b6d4); background-size: 3rem 3rem;"></div></div>
  <div class="col-6"><div class="h-6rem bg-no-repeat bg-right-bottom border-round" style="background-image: linear-gradient(135deg, #06b6d4, #22d3ee); background-size: 3rem 3rem;"></div></div>
</div>`,
            },
        ],
    }),
];

const border: DocPage[] = [
    page({
        slug: 'border/border-radius',
        title: 'Border Radius',
        description: 'Round corners with a token radius, a circle or directional corners.',
        group: 'border',
        order: 1,
        intro: 'Radius utilities use the theme’s border-radius token. Directional variants round only one side, which is useful for tabs and attached panels.',
        classes: ['border-noround', 'border-round', 'border-circle', 'border-round-left', 'border-round-top', 'border-round-right', 'border-round-bottom'],
        demos: [
            {
                title: 'Radius',
                code: `<div class="flex align-items-center">
  <div class="w-6rem h-6rem m-1 bg-blue-500 border-round"></div>
  <div class="w-6rem h-6rem m-1 bg-cyan-500 border-circle"></div>
  <div class="w-6rem h-6rem m-1 bg-blue-500 border-round-top"></div>
  <div class="w-6rem h-6rem m-1 bg-cyan-500 border-noround"></div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'border/border-width',
        title: 'Border Width',
        description: 'Add a 1–3px border on all sides or a specific direction.',
        group: 'border',
        order: 2,
        intro: 'Border width utilities also ship with a border-none reset. Every direction and width has a responsive variant.',
        classes: borderWidthClasses,
        demos: [
            {
                title: 'Widths',
                code: `<div class="flex flex-wrap">
  <div class="w-8rem h-6rem m-1 border-1 border-blue-500 border-round"></div>
  <div class="w-8rem h-6rem m-1 border-2 border-blue-500 border-round"></div>
  <div class="w-8rem h-6rem m-1 border-3 border-blue-500 border-round"></div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'border/border-style',
        title: 'Border Style',
        description: 'Choose solid, dashed, dotted or double borders.',
        group: 'border',
        order: 3,
        intro: 'Border style determines the look of an existing border width. Combine it with border color for the final result.',
        classes: ['border-solid', 'border-dashed', 'border-dotted', 'border-double'],
        demos: [
            {
                title: 'Styles',
                code: `<div class="flex flex-wrap">
  <div class="w-8rem h-5rem m-1 border-2 border-solid border-blue-500 border-round"></div>
  <div class="w-8rem h-5rem m-1 border-2 border-dashed border-blue-500 border-round"></div>
  <div class="w-8rem h-5rem m-1 border-2 border-dotted border-blue-500 border-round"></div>
  <div class="w-8rem h-5rem m-1 border-2 border-double border-blue-500 border-round"></div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'border/border-color',
        title: 'Border Color',
        description: 'Apply palette, surface and transparent border colors.',
        group: 'border',
        order: 4,
        intro: 'Border colors share the palette with backgrounds and text. Use a transparent border when a hover state should not shift the layout.',
        palette: 'border',
        classes: ['border-primary', 'border-white', 'border-transparent', 'border-blue-500', 'border-cyan-500', 'surface-border'],
        demos: [
            {
                title: 'Color borders',
                code: `<div class="flex flex-wrap">
  <div class="w-8rem h-5rem m-1 border-2 border-blue-500 border-round"></div>
  <div class="w-8rem h-5rem m-1 border-2 border-cyan-500 border-round"></div>
  <div class="w-8rem h-5rem m-1 border-2 border-green-500 border-round"></div>
</div>`,
            },
        ],
    }),
];

const effects: DocPage[] = [
    page({
        slug: 'effects/elevation',
        title: 'Elevation',
        description: 'Add depth with a consistent set of shadows.',
        group: 'effects',
        order: 1,
        intro: 'Elevation utilities range from a hairline shadow to a dramatic floating panel. Use the lowest level that communicates the layer.',
        classes: ['shadow-none', 'shadow-1', 'shadow-2', 'shadow-3', 'shadow-4', 'shadow-5', 'shadow-6', 'shadow-7', 'shadow-8'],
        demos: [
            {
                title: 'Shadow levels',
                code: `<div class="flex flex-wrap">
  ${Array.from({ length: 6 }, (_, index) => `<div class="w-6rem h-5rem m-2 surface-card border-round shadow-${index + 1} flex align-items-center justify-content-center text-sm font-bold">${index + 1}</div>`).join('\n  ')}
</div>`,
            },
        ],
    }),
    page({
        slug: 'effects/opacity',
        title: 'Opacity',
        description: 'Set element opacity from 0 to 100%.',
        group: 'effects',
        order: 2,
        intro: 'Opacity affects the entire element, including its children. For a semi-transparent background only, use an alpha background color instead.',
        classes: ['opacity-0', 'opacity-10', 'opacity-20', 'opacity-30', 'opacity-40', 'opacity-50', 'opacity-60', 'opacity-70', 'opacity-80', 'opacity-90', 'opacity-100'],
        demos: [
            {
                title: 'Opacity steps',
                code: `<div class="flex flex-wrap">
  <div class="text-center m-2"><div class="w-6rem h-4rem bg-blue-500 border-round opacity-100"></div><span class="text-sm font-semibold">100%</span></div>
  <div class="text-center m-2"><div class="w-6rem h-4rem bg-blue-500 border-round opacity-70"></div><span class="text-sm font-semibold">70%</span></div>
  <div class="text-center m-2"><div class="w-6rem h-4rem bg-blue-500 border-round opacity-40"></div><span class="text-sm font-semibold">40%</span></div>
  <div class="text-center m-2"><div class="w-6rem h-4rem bg-blue-500 border-round opacity-10"></div><span class="text-sm font-semibold">10%</span></div>
</div>`,
            },
        ],
    }),
];

const transitions: DocPage[] = [
    page({
        slug: 'transitions/property',
        title: 'Transition Property',
        description: 'Choose which properties animate between states.',
        group: 'transitions',
        order: 1,
        intro: 'Transition utilities define what changes when a state changes. Pair a property with a duration and a timing function.',
        classes: ['transition-none', 'transition-all', 'transition-colors', 'transition-transform'],
        demos: [
            {
                title: 'Hover transition',
                code: `<div class="flex flex-wrap">
  <div class="w-8rem h-6rem m-2 bg-blue-700 text-white border-round transition-colors transition-duration-300 hover:bg-cyan-800"></div>
  <div class="w-8rem h-6rem m-2 bg-blue-500 border-round transition-none hover:bg-cyan-500"></div>
</div>`,
            },
        ],
        notes: ['When prefers-reduced-motion is set, transition durations and delays are reduced to 0.01ms so state changes remain instant without removing the behavior. Read the <a href="../../accessibility/">accessibility guide</a> for motion and forced-colors guidance.'],
    }),
    page({
        slug: 'transitions/duration',
        title: 'Transition Duration',
        description: 'Set how long a transition takes.',
        group: 'transitions',
        order: 2,
        intro: 'Durations range from 100ms for micro-interactions to 3s for deliberate reveals. Most interface transitions feel best between 150ms and 300ms.',
        classes: ['transition-duration-100', 'transition-duration-150', 'transition-duration-200', 'transition-duration-300', 'transition-duration-400', 'transition-duration-500', 'transition-duration-1000', 'transition-duration-2000', 'transition-duration-3000'],
        demos: [
            {
                title: 'Durations',
                code: `<div class="flex flex-wrap">
  <div class="w-8rem h-5rem m-2 bg-blue-700 text-white border-round transition-colors transition-duration-100 hover:bg-cyan-800">100ms</div>
  <div class="w-8rem h-5rem m-2 bg-blue-700 text-white border-round transition-colors transition-duration-300 hover:bg-cyan-800">300ms</div>
  <div class="w-8rem h-5rem m-2 bg-blue-700 text-white border-round transition-colors transition-duration-1000 hover:bg-cyan-800">1000ms</div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'transitions/timing-function',
        title: 'Transition Timing Function',
        description: 'Control the acceleration curve of a transition.',
        group: 'transitions',
        order: 3,
        intro: 'Timing functions give motion its character. Ease-out is a safe default for elements entering; linear suits progress indicators.',
        classes: ['transition-linear', 'transition-ease-in', 'transition-ease-out', 'transition-ease-in-out'],
        demos: [
            {
                title: 'Curves',
                code: `<div class="flex flex-wrap">
  <div class="w-8rem h-5rem m-2 bg-blue-700 text-white border-round transition-colors transition-duration-500 transition-linear hover:bg-cyan-800">linear</div>
  <div class="w-8rem h-5rem m-2 bg-blue-700 text-white border-round transition-colors transition-duration-500 transition-ease-out hover:bg-cyan-800">ease-out</div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'transitions/delay',
        title: 'Transition Delay',
        description: 'Wait before a transition starts.',
        group: 'transitions',
        order: 4,
        intro: 'Delays can create a choreographed sequence, but long delays make interfaces feel unresponsive. Keep them under 300ms for controls.',
        classes: ['transition-delay-100', 'transition-delay-150', 'transition-delay-200', 'transition-delay-300', 'transition-delay-400', 'transition-delay-500', 'transition-delay-1000'],
        demos: [
            {
                title: 'Staggered cards',
                code: `<div class="flex flex-wrap">
  <div class="w-8rem h-5rem m-2 bg-blue-700 text-white border-round transition-colors transition-duration-300 transition-delay-100 hover:bg-cyan-800">100ms</div>
  <div class="w-8rem h-5rem m-2 bg-blue-700 text-white border-round transition-colors transition-duration-300 transition-delay-300 hover:bg-cyan-800">300ms</div>
</div>`,
            },
        ],
    }),
];

const animations: DocPage[] = [
    page({
        slug: 'animations/overview',
        title: 'Animations',
        description: 'Ready-made keyframe animations for entrances, exits and reveals.',
        group: 'animations',
        order: 1,
        intro: 'Animation utilities apply a named keyframe animation. Use them for short interface feedback; avoid looping animations that distract from content.',
        classes: ['fadein', 'fadeout', 'scalein', 'slidedown', 'slideup', 'fadeinleft', 'fadeoutleft', 'fadeinright', 'fadeoutright', 'fadeinup', 'fadeoutup', 'fadeindown', 'fadeoutdown', 'animate-width'],
        demos: [
            {
                title: 'Entrance animations',
                code: `<div class="flex flex-wrap">
  <div class="w-8rem h-6rem m-2 bg-blue-700 text-white border-round fadein">fadein</div>
  <div class="w-8rem h-6rem m-2 bg-cyan-800 text-white border-round fadeinup">fadeinup</div>
  <div class="w-8rem h-6rem m-2 bg-blue-700 text-white border-round scalein">scalein</div>
</div>`,
            },
        ],
        notes: ['When prefers-reduced-motion is set, the library reduces animation durations, delays and iteration counts. Override that media block only for intentional, user-triggered motion. Read the <a href="../../accessibility/">accessibility guide</a> for motion and forced-colors guidance.'],
    }),
    page({
        slug: 'animations/duration',
        title: 'Animation Duration',
        description: 'Set how long an animation runs.',
        group: 'animations',
        order: 2,
        intro: 'Duration utilities pair with any animation class. Use short durations for feedback and longer durations for entrance sequences.',
        classes: ['animation-duration-100', 'animation-duration-150', 'animation-duration-200', 'animation-duration-300', 'animation-duration-400', 'animation-duration-500', 'animation-duration-1000', 'animation-duration-2000', 'animation-duration-3000'],
        demos: [
            {
                title: 'Duration',
                code: `<div class="w-8rem h-6rem bg-blue-700 text-white border-round fadein animation-duration-1000 flex align-items-center justify-content-center text-white font-bold">1000ms</div>`,
            },
        ],
    }),
    page({
        slug: 'animations/delay',
        title: 'Animation Delay',
        description: 'Wait before an animation starts.',
        group: 'animations',
        order: 3,
        intro: 'Delays are useful for staggered entrances. Combine them with a short duration so the interface still feels immediate.',
        classes: ['animation-delay-100', 'animation-delay-150', 'animation-delay-200', 'animation-delay-300', 'animation-delay-400', 'animation-delay-500', 'animation-delay-1000'],
        demos: [
            {
                title: 'Stagger',
                code: `<div class="flex flex-wrap">
  <div class="w-8rem h-6rem m-2 bg-blue-700 text-white border-round fadein animation-delay-100"></div>
  <div class="w-8rem h-6rem m-2 bg-cyan-500 border-round fadein animation-delay-300"></div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'animations/iteration',
        title: 'Animation Iteration',
        description: 'Run an animation once, twice or forever.',
        group: 'animations',
        order: 4,
        intro: 'Iteration count controls repetition. Infinite animations should respect reduced motion and never block interaction.',
        classes: ['animation-iteration-1', 'animation-iteration-2', 'animation-iteration-infinite'],
        demos: [
            {
                title: 'Repeat twice',
                code: `<div class="w-8rem h-6rem bg-blue-700 text-white border-round fadein animation-duration-500 animation-iteration-2"></div>`,
            },
        ],
    }),
    page({
        slug: 'animations/timing-function',
        title: 'Animation Timing Function',
        description: 'Set the acceleration curve of an animation.',
        group: 'animations',
        order: 5,
        intro: 'Timing functions are shared between transitions and animations. Ease-in-out is a balanced choice for entrances and exits.',
        classes: ['animation-linear', 'animation-ease-in', 'animation-ease-out', 'animation-ease-in-out'],
        demos: [
            {
                title: 'Ease out',
                code: `<div class="w-8rem h-6rem bg-blue-700 text-white border-round fadein animation-duration-500 animation-ease-out"></div>`,
            },
        ],
    }),
    page({
        slug: 'animations/fill',
        title: 'Animation Fill',
        description: 'Keep the final or initial animation state after it finishes.',
        group: 'animations',
        order: 6,
        intro: 'Fill mode prevents an element from snapping back after an animation. Use forwards for entrances and both when the start state also matters.',
        classes: ['animation-fill-none', 'animation-fill-forwards', 'animation-fill-backwards', 'animation-fill-both'],
        demos: [
            {
                title: 'Fill forwards',
                code: `<div class="w-8rem h-6rem bg-blue-700 text-white border-round fadein animation-duration-500 animation-fill-forwards"></div>`,
            },
        ],
    }),
];

const transforms: DocPage[] = [
    page({
        slug: 'transforms/translate',
        title: 'Translate',
        description: 'Move an element along the X or Y axis.',
        group: 'transforms',
        order: 1,
        intro: 'Translate utilities are useful for sliding panels, tooltips and hover effects. They do not affect the document flow.',
        classes: ['translate-x-0', 'translate-x-100', '-translate-x-100', 'translate-y-0', 'translate-y-100', '-translate-y-100'],
        demos: [
            {
                title: 'Translate',
                code: `<div class="flex flex-wrap">
  <div class="w-8rem h-6rem m-2 bg-blue-500 border-round translate-x-0"></div>
  <div class="w-8rem h-6rem m-2 bg-cyan-500 border-round translate-y-100"></div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'transforms/origin',
        title: 'Transform Origin',
        description: 'Set the point around which a transform is applied.',
        group: 'transforms',
        order: 2,
        intro: 'Transform origin matters for rotation and scaling. The default is the center of the element.',
        classes: ['origin-center', 'origin-top', 'origin-top-right', 'origin-right', 'origin-bottom-right', 'origin-bottom', 'origin-bottom-left', 'origin-left', 'origin-top-left'],
        demos: [
            {
                title: 'Scale from the corner',
                code: `<div class="w-10rem h-8rem bg-blue-500 border-round origin-top-left" style="transform: scale(.8)"></div>`,
            },
        ],
        notes: ['The library currently emits `top-left` for `origin-top-left`, which is not a valid CSS value. Prefer `origin-top` or `origin-left` until this is fixed.'],
    }),
    page({
        slug: 'transforms/rotate',
        title: 'Rotate',
        description: 'Rotate an element by 45, 90 or 180 degrees.',
        group: 'transforms',
        order: 3,
        intro: 'Rotate utilities are commonly used for chevrons, close icons and decorative elements. Combine them with transitions for smooth state changes.',
        classes: ['rotate-45', '-rotate-45', 'rotate-90', '-rotate-90', 'rotate-180', '-rotate-180'],
        demos: [
            {
                title: 'Rotate',
                code: `<div class="flex align-items-center">
  <div class="w-6rem h-6rem m-2 bg-blue-700 border-round flex align-items-center justify-content-center text-white font-bold rotate-45">45</div>
  <div class="w-6rem h-6rem m-2 bg-cyan-800 border-round flex align-items-center justify-content-center text-white font-bold rotate-90">90</div>
</div>`,
            },
        ],
    }),
];

const interactivity: DocPage[] = [
    page({
        slug: 'interactivity/appearance',
        title: 'Appearance',
        description: 'Remove native browser styling from form controls.',
        group: 'interactivity',
        order: 1,
        intro: 'Appearance none is used when building custom selects, checkboxes and buttons on top of native elements.',
        classes: ['appearance-none'],
        demos: [
            {
                title: 'Custom select',
                code: `<select class="appearance-none inputfield w-12rem" aria-label="Choose an option"><option>Choose an option</option><option>Second option</option></select>`,
            },
        ],
    }),
    page({
        slug: 'interactivity/cursor',
        title: 'Cursor',
        description: 'Change the mouse cursor to signal interactivity.',
        group: 'interactivity',
        order: 2,
        intro: 'Cursor utilities are a hint, not a replacement for real interactive semantics. Use them on buttons, rows and draggable handles.',
        classes: ['cursor-auto', 'cursor-pointer', 'cursor-wait', 'cursor-move'],
        demos: [
            {
                title: 'Cursors',
                code: `<div class="flex flex-wrap">
  <div class="w-8rem h-5rem m-2 bg-blue-700 text-white border-round flex align-items-center justify-content-center cursor-pointer">pointer</div>
  <div class="w-8rem h-5rem m-2 bg-cyan-800 text-white border-round flex align-items-center justify-content-center cursor-wait">wait</div>
  <div class="w-8rem h-5rem m-2 bg-blue-700 text-white border-round flex align-items-center justify-content-center cursor-move">move</div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'interactivity/outline',
        title: 'Outline',
        description: 'Remove the default outline from a focused element.',
        group: 'interactivity',
        order: 3,
        intro: 'Removing an outline without a replacement focus style makes an interface inaccessible. Always provide a visible focus ring.',
        classes: ['outline-none'],
        demos: [
            {
                title: 'Custom focus ring',
                code: `<input class="inputfield outline-none" aria-label="Focused input example" style="box-shadow: 0 0 0 3px rgba(37,99,235,.35)" value="Focused input" />`,
            },
        ],
    }),
    page({
        slug: 'interactivity/pointer-events',
        title: 'Pointer Events',
        description: 'Enable or disable mouse, touch and pen events on an element.',
        group: 'interactivity',
        order: 4,
        intro: 'Pointer events none makes an element transparent to interaction while keeping it visible. Use it for overlays and decorative layers.',
        classes: ['pointer-events-none', 'pointer-events-auto'],
        demos: [
            {
                title: 'Disabled interaction',
                code: `<div class="relative">
  <button class="px-3 py-2 bg-blue-700 text-white border-round" type="button">Clickable</button>
  <div class="absolute top-0 left-0 w-full h-full pointer-events-none" style="background: rgba(37,99,235,.12)"></div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'interactivity/user-select',
        title: 'User Select',
        description: 'Control whether text can be selected.',
        group: 'interactivity',
        order: 5,
        intro: 'User select is useful for UI labels that should not be copied, and for code samples that should be easy to select.',
        classes: ['select-none', 'select-text', 'select-all', 'select-auto'],
        demos: [
            {
                title: 'Selection',
                code: `<div class="w-full">
  <div class="select-none p-2 bg-blue-100 text-gray-900 border-round mb-2">This text cannot be selected.</div>
  <div class="select-all p-2 bg-cyan-100 text-gray-900 border-round">Click once to select everything.</div>
</div>`,
            },
        ],
    }),
    page({
        slug: 'interactivity/screen-reader',
        title: 'Screen Reader',
        description: 'Hide content visually while keeping it available to assistive technology.',
        group: 'interactivity',
        order: 6,
        intro: 'Screen-reader utilities separate the visual presentation from the accessible name. Use sr-only for icon-only labels, sr-only-focusable for skip links, and not-sr-only to restore the normal box.',
        classes: screenReaderClasses,
        demos: [
            {
                title: 'Icon-only button',
                description: 'The button shows a symbol; the accessible name is provided by sr-only.',
                code: `<div class="w-full p-3 surface-card border-round border-1 surface-border">
  <button type="button" class="px-3 py-2 bg-blue-700 text-white border-round">
    <span class="sr-only">Open settings</span>
    <span aria-hidden="true">⚙</span>
  </button>
  <p class="text-sm mt-2">Focus the button and inspect its accessible name.</p>
</div>`,
            },
            {
                title: 'Focusable skip link',
                description: 'The link is hidden until it receives keyboard focus.',
                code: `<div class="w-full p-3 surface-card border-round border-1 surface-border">
  <a class="sr-only-focusable px-3 py-2 bg-blue-700 text-white border-round" href="#main">Skip to content</a>
  <p class="text-sm mt-2">Press Tab to reveal the skip link.</p>
</div>`,
            },
            {
                title: 'Hidden stays hidden',
                description: 'The hidden utility must win when both classes are present.',
                code: `<div class="w-full p-3 surface-card border-round border-1 surface-border">
  <a class="hidden sr-only-focusable px-3 py-2 bg-blue-700 text-white border-round" href="#main">Hidden skip link</a>
  <p class="text-sm">This link must not be reachable with Tab.</p>
</div>`,
            },
        ],
        notes: ['Do not hide content that is required to understand the page. Use sr-only for a redundant visual label, and always test the focusable variant with a keyboard. Combining hidden with sr-only-focusable keeps the element hidden. See the <a href="../../accessibility/">accessibility guide</a> for labeling and keyboard patterns.'],
    }),
    page({
        slug: 'interactivity/focus-ring',
        title: 'Focus Ring',
        description: 'Add a visible, theme-aware focus indicator for keyboard users.',
        group: 'interactivity',
        order: 7,
        intro: 'Focus rings appear only with :focus-visible, so pointer clicks do not add noise while keyboard navigation stays visible. The ring color follows the theme and falls back to the system canvas color in forced-colors mode.',
        classes: focusRingClasses,
        demos: [
            {
                title: 'Buttons',
                description: 'Use the default ring, an inset ring or the high-contrast variant.',
                code: `<div class="flex flex-wrap gap-3 w-full">
  <button type="button" class="focus-ring px-3 py-2 bg-blue-700 text-white border-round">focus-ring</button>
  <button type="button" class="focus-ring-inset px-3 py-2 bg-cyan-800 text-white border-round">focus-ring-inset</button>
  <button type="button" class="focus-ring-contrast px-3 py-2 surface-card border-round border-1 surface-border">focus-ring-contrast</button>
</div>`,
            },
            {
                title: 'Input and opt-out',
                description: 'Pair a ring with a form control. Only use focus-ring-none when an equivalent indicator exists.',
                code: `<div class="w-full p-3 surface-card border-round border-1 surface-border">
  <label for="focus-demo" class="block text-sm font-semibold mb-1">Project name</label>
  <input id="focus-demo" class="inputfield focus-ring w-full" value="AnywhereFlex" />
  <button type="button" class="focus-ring-none mt-3 px-3 py-2 bg-blue-700 text-white border-round">Custom indicator elsewhere</button>
</div>`,
            },
        ],
        notes: ['Never remove the focus indicator without providing an equally visible custom state. Test with Tab, Shift+Tab and a high-contrast theme. See the <a href="../../accessibility/">accessibility guide</a> for the full keyboard checklist.'],
    }),
    page({
        slug: 'interactivity/accent-color',
        title: 'Accent Color',
        description: 'Tint native checkboxes, radios, ranges and progress controls.',
        group: 'interactivity',
        order: 8,
        intro: 'Accent color styles the browser-drawn parts of native controls. Use the theme accent for consistency, or currentColor when the control should follow its surrounding text.',
        classes: accentClasses,
        demos: [
            {
                title: 'Checkboxes and radios',
                description: 'Native controls keep their platform behavior while picking up the theme accent.',
                code: `<div class="w-full p-3 surface-card border-round border-1 surface-border">
  <label class="flex align-items-center gap-2 mb-2"><input type="checkbox" class="accent-primary" checked /> accent-primary checkbox</label>
  <label class="flex align-items-center gap-2 mb-2"><input type="checkbox" class="accent-current" checked /> accent-current checkbox</label>
  <label class="flex align-items-center gap-2 mb-2"><input type="checkbox" class="accent-auto" checked /> accent-auto checkbox</label>
  <label class="flex align-items-center gap-2 mb-2"><input type="checkbox" class="accent-transparent" /> accent-transparent checkbox</label>
  <label class="flex align-items-center gap-2"><input type="radio" name="accent-demo" class="accent-primary" checked /> accent-primary radio</label>
</div>`,
            },
            {
                title: 'Range input',
                description: 'The range track and thumb follow the same accent.',
                code: `<div class="w-full p-3 surface-card border-round border-1 surface-border">
  <label for="accent-range" class="block text-sm font-semibold mb-1">Coverage</label>
  <input id="accent-range" type="range" class="accent-primary w-full" min="0" max="100" value="64" />
</div>`,
            },
        ],
        notes: ['Accent color affects browser-drawn controls only; fully custom controls need their own colors. Verify the selected state in light, dark and forced-colors modes, and keep a visible focus ring on the input. See the <a href="../../modern-css/">modern CSS guide</a> for combined examples.'],
    }),
    page({
        slug: 'interactivity/caret-color',
        title: 'Caret Color',
        description: 'Match the text caret to the theme or a semantic state.',
        group: 'interactivity',
        order: 9,
        intro: 'Caret color changes the blinking insertion point in text fields. Use the theme accent for consistency, currentColor to inherit from text, or transparent only when a custom caret is drawn elsewhere.',
        classes: caretClasses,
        demos: [
            {
                title: 'Text fields',
                description: 'Focus each field to compare the caret color.',
                code: `<div class="flex flex-column gap-3 w-full p-3 surface-card border-round border-1 surface-border">
  <input class="inputfield caret-primary" value="caret-primary" aria-label="caret-primary example" />
  <input class="inputfield caret-current text-primary" value="caret-current" aria-label="caret-current example" />
  <input class="inputfield caret-auto" value="caret-auto" aria-label="caret-auto example" />
  <input class="inputfield caret-transparent" value="caret-transparent" aria-label="caret-transparent example" />
</div>`,
            },
            {
                title: 'Textarea',
                description: 'Use currentColor when the caret should follow the field text.',
                code: `<div class="w-full p-3 surface-card border-round border-1 surface-border">
  <label for="caret-note" class="block text-sm font-semibold mb-1">Release note</label>
  <textarea id="caret-note" class="inputfield caret-current w-full" rows="3">A shorter caret that follows the text color.</textarea>
</div>`,
            },
        ],
        notes: ['The caret is visible only while the field is focused. Keep a visible focus ring and never use caret-transparent without an equivalent custom indicator. Verify the field in light, dark and forced-colors modes. See the <a href="../../modern-css/">modern CSS guide</a> for combined examples.'],
    }),
    page({
        slug: 'interactivity/scroll-snap',
        title: 'Scroll Snap',
        description: 'Build keyboard-friendly horizontal and vertical snap carousels.',
        group: 'interactivity',
        order: 10,
        intro: 'Scroll snap makes a scroll container settle on meaningful items. Put the snap type on the scrolling container and the align/stop utilities on its children.',
        classes: scrollSnapClasses,
        demos: [
            {
                title: 'Horizontal carousel',
                description: 'Scroll horizontally with a trackpad or keyboard; each card snaps to the start of the container.',
                code: `<div class="snap-x flex gap-3 overflow-x-auto p-2 w-full surface-100 border-round" tabindex="0" role="region" aria-label="Project carousel">
  <div class="snap-start flex-none w-16rem p-3 bg-blue-700 text-white border-round">Overview</div>
  <div class="snap-start flex-none w-16rem p-3 bg-cyan-800 text-white border-round">Activity</div>
  <div class="snap-start snap-always flex-none w-16rem p-3 bg-blue-700 text-white border-round">Settings</div>
</div>`,
            },
            {
                title: 'Vertical list',
                description: 'Snap rows in a constrained vertical scroller without hiding keyboard focus.',
                code: `<div class="snap-y overflow-y-auto h-16rem w-full surface-100 border-round p-2" tabindex="0" role="region" aria-label="Deployment activity">
  <div class="snap-start h-6rem mb-2 p-3 surface-card border-round border-1 surface-border">Build passed</div>
  <div class="snap-start h-6rem mb-2 p-3 surface-card border-round border-1 surface-border">Deploy queued</div>
  <div class="snap-start h-6rem p-3 surface-card border-round border-1 surface-border">Release published</div>
</div>`,
            },
        ],
        notes: ['Mandatory snapping can make long content feel trapped; use snap-none or a proximity strategy when free scrolling matters more. Always test focus movement and keyboard scrolling inside the container. See the <a href="../../modern-css/">modern CSS guide</a> for combined examples.'],
    }),
];

const groups: DocGroup[] = [
    { id: 'layout', label: 'Layout', pages: layout },
    { id: 'flexbox', label: 'Flexbox', pages: flexbox },
    { id: 'grid', label: 'Grid', pages: grid },
    { id: 'spacing', label: 'Spacing', pages: spacing },
    { id: 'sizing', label: 'Sizing', pages: sizing },
    { id: 'typography', label: 'Typography', pages: typography },
    { id: 'background', label: 'Background', pages: background },
    { id: 'border', label: 'Border', pages: border },
    { id: 'effects', label: 'Effects', pages: effects },
    { id: 'transitions', label: 'Transitions', pages: transitions },
    { id: 'animations', label: 'Animations', pages: animations },
    { id: 'transforms', label: 'Transforms', pages: transforms },
    { id: 'interactivity', label: 'Interactivity', pages: interactivity },
];

export const docGroups = groups;
export const docPages = groups.flatMap((group) => group.pages);
export const pageBySlug = new Map(docPages.map((page) => [page.slug, page]));

export const colorNames = colors;
export const colorShades = shades;
export const paletteFor = (prefix: 'text' | 'bg' | 'border') => paletteClasses(prefix);
