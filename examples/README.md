# Starter templates

Minimal projects that show the same AnywhereFlex shell in four frameworks. Each template installs only its framework toolchain and `@anywhere-ui/flex`; the library is consumed from npm, not from this workspace.

| Template | Stack | Commands |
| --- | --- | --- |
| [`vite-vanilla`](./vite-vanilla/) | Vite + JavaScript | `npm install`, `npm run dev`, `npm run build` |
| [`vite-react`](./vite-react/) | Vite + React | `npm install`, `npm run dev`, `npm run build` |
| [`vite-vue`](./vite-vue/) | Vite + Vue | `npm install`, `npm run dev`, `npm run build` |
| [`angular`](./angular/) | Angular CLI | `npm install`, `npm run dev`, `npm run build` |

## Shared setup

Every template imports the base stylesheet first, then a theme:

```js
import '@anywhere-ui/flex/anywhere-flex.css';
import '@anywhere-ui/flex/themes/any-blue.css';
```

Add the dark theme and `data-theme="dark"` on the root element to switch themes.

## Requirements

- Node 22
- npm
- Network access for the first install

These are standalone projects. Run commands inside the template directory; they are not npm workspaces of the library repository.
