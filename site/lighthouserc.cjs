module.exports = {
    ci: {
        collect: {
            url: [
                'http://127.0.0.1:4322/anywhere-flex/',
                'http://127.0.0.1:4322/anywhere-flex/docs/spacing/gap/',
                'http://127.0.0.1:4322/anywhere-flex/docs/patterns/layouts/',
            ],
            startServerCommand: 'node scripts/serve-dist.mjs',
            startServerReadyPattern: 'Lighthouse static server listening',
            startServerReadyTimeout: 30_000,
            numberOfRuns: 1,
            settings: {
                chromeFlags: '--headless=new --no-sandbox',
            },
        },
        assert: {
            assertions: {
                'categories:performance': ['error', { minScore: 0.8 }],
                'categories:accessibility': ['error', { minScore: 0.95 }],
                'categories:best-practices': ['warn', { minScore: 0.9 }],
                'categories:seo': ['error', { minScore: 0.95 }],
                'color-contrast': 'error',
                'image-alt': 'error',
                'link-name': 'error',
            },
        },
        upload: {
            target: 'filesystem',
            outputDir: '.lighthouseci',
        },
    },
};
