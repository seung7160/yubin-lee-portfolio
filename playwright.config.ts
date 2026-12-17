import { defineConfig } from '@playwright/test';
export default defineConfig({
 testDir: './tests/browser', fullyParallel: false, workers: 1,
 reporter: [['list']], use: { baseURL: process.env.E2E_BASE_URL || 'http://127.0.0.1:5174', channel: 'chrome', headless: true, viewport: { width: 1440, height: 900 }, trace: 'retain-on-failure' },
 webServer: process.env.E2E_BASE_URL ? undefined : { command: 'npm run dev -- --port 5174 --strictPort', url: 'http://127.0.0.1:5174', reuseExistingServer: true, timeout: 30000 },
});
