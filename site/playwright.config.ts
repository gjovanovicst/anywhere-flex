import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './tests/e2e',
    fullyParallel: true,
    forbidOnly: Boolean(process.env.CI),
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: process.env.CI ? 'github' : 'list',
    snapshotPathTemplate: '{testDir}/__screenshots__/{testFilePath}/{arg}{ext}',
    use: {
        baseURL: process.env.PLAYWRIGHT_BASE_URL ?? 'http://localhost:4322/anywhere-flex/',
        trace: 'retain-on-failure',
        locale: 'en-US',
        timezoneId: 'Europe/Belgrade',
    },
    projects: [
        {
            name: 'desktop',
            use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } },
        },
        {
            name: 'mobile',
            use: { ...devices['Pixel 7'], viewport: { width: 390, height: 844 } },
        },
    ],
    webServer: {
        command: 'npm run preview -- --port 4322',
        url: 'http://localhost:4322/anywhere-flex/',
        reuseExistingServer: !process.env.CI,
        timeout: 120_000,
    },
});
