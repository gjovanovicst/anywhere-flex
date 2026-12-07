import { defineConfig } from 'astro/config';

const rawBase = process.env.PUBLIC_BASE_PATH ?? '/';
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/|\/$/g, '')}/`;
const site = process.env.SITE_URL ?? 'https://adaleks.github.io';

export default defineConfig({
    site,
    base,
    trailingSlash: 'always',
    outDir: './dist',
    build: {
        format: 'directory',
    },
    vite: {
        css: {
            postcss: {
                plugins: [],
            },
        },
    },
});
