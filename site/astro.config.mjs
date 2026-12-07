import { defineConfig } from 'astro/config';

const rawBase = process.env.PUBLIC_BASE_PATH ?? '/';
const base = rawBase === '/' ? '/' : `/${rawBase.replace(/^\/|\/$/g, '')}/`;

export default defineConfig({
    site: 'https://gjovanovicst.github.io',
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
