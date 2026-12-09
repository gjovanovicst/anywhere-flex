# AnywhereFlex

AnywhereFlex is a lightweight responsive CSS utility library to accompany Anywhere UI libraries and static webpages as well.

## Installation

```bash
npm install @anywhere-ui/flex
```

Load the compiled CSS and the light theme:

```js
import '@anywhere-ui/flex/anywhere-flex.css';
import '@anywhere-ui/flex/themes/any-blue.css';
```

### Load from CDN

```html
<link rel="stylesheet" href="https://unpkg.com/@anywhere-ui/flex@1.4.1/anywhere-flex.min.css" />
<link rel="stylesheet" href="https://unpkg.com/@anywhere-ui/flex@1.4.1/themes/any-blue.css" />
```

## Themes

The package includes `any-blue` and its dark companion. Add `data-theme="dark"` to the root element to activate the dark variables.

```html
<html data-theme="dark">
    <head>
        <link rel="stylesheet" href="https://unpkg.com/@anywhere-ui/flex@1.4.1/themes/any-blue.css" />
        <link rel="stylesheet" href="https://unpkg.com/@anywhere-ui/flex@1.4.1/themes/any-blue-dark.css" />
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
