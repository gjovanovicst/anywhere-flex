# AnywhereFlex

[![npm](https://img.shields.io/npm/v/@anywhere-ui/flex.svg)](https://www.npmjs.com/package/@anywhere-ui/flex)
[![Documentation](https://img.shields.io/badge/docs-live-2563eb.svg)](https://adaleks.github.io/anywhere-flex/)
[![CI](https://github.com/adaleks/anywhere-flex/actions/workflows/ci.yml/badge.svg)](https://github.com/adaleks/anywhere-flex/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/adaleks/anywhere-flex/blob/master/LICENSE)

A lightweight, **framework-independent** CSS utility framework for modern responsive interfaces. Flexbox, grid, spacing, sizing, typography, borders, effects and motion, driven by themeable CSS variables.

- **25 KB gzipped** for the full build
- **Zero runtime dependencies**
- **Responsive prefixes**: `sm:`, `md:`, `lg:`, `xl:`
- **Framework-independent**: Angular, React, Vue or plain HTML
- **Optional Anywhere UI integration** through shared theme tokens

## Install

```bash
npm install @anywhere-ui/flex
```

Load the utilities and the default theme:

```js
import '@anywhere-ui/flex/anywhere-flex.css';
import '@anywhere-ui/flex/themes/any-blue.css';
// Optional dark theme; activate with data-theme="dark"
import '@anywhere-ui/flex/themes/any-blue-dark.css';
```

Or load it from a CDN:

```html
<link rel="stylesheet" href="https://unpkg.com/@anywhere-ui/flex@1.5.0/anywhere-flex.min.css" />
<link rel="stylesheet" href="https://unpkg.com/@anywhere-ui/flex@1.5.0/themes/any-blue.css" />
```

## Quick example

```html
<section class="surface-card border-round shadow-2 p-4 md:p-5">
    <div class="flex flex-column md:flex-row align-items-start justify-content-between">
        <div class="text-4xl font-bold">$48,290</div>
        <span class="bg-green-100 text-green-900 text-xs font-semibold px-2 py-1 border-round">+12.4%</span>
    </div>
</section>
```

## Documentation

Full guides, live demos and generated class tables:

**https://adaleks.github.io/anywhere-flex/**

- [Installation](https://adaleks.github.io/anywhere-flex/docs/getting-started/)
- [Theming](https://adaleks.github.io/anywhere-flex/docs/theming/)
- [Accessibility](https://adaleks.github.io/anywhere-flex/docs/accessibility/)
- [Layout patterns](https://adaleks.github.io/anywhere-flex/docs/patterns/layouts/)
- [All utilities](https://adaleks.github.io/anywhere-flex/docs/layout/display/)

## Themes

The package includes `any-blue` and its dark companion. Add `data-theme="dark"` to the root element to activate the dark variables.

```html
<html data-theme="dark">
    <head>
        <link rel="stylesheet" href="https://unpkg.com/@anywhere-ui/flex@1.5.0/themes/any-blue.css" />
        <link rel="stylesheet" href="https://unpkg.com/@anywhere-ui/flex@1.5.0/themes/any-blue-dark.css" />
    </head>
</html>
```

## Sass source

Import the Sass entry point when you want to customize the spacing scale, breakpoints or theme tokens:

```scss
@import '@anywhere-ui/flex/scss/anywhere-flex';
@import '@anywhere-ui/flex/scss/themes/any-blue';
```

Build the Sass with your bundler or the Sass CLI. The compiled CSS remains available for projects that do not use Sass.

## License

MIT © AdaleksTech. See [LICENSE](https://github.com/adaleks/anywhere-flex/blob/master/LICENSE).
