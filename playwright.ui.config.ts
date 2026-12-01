import { defineConfig } from '@playwright/test';

// Run `npm run build --workspace client` first. Uses mocked APIs and the real production bundle.
export default defineConfig({
  testDir: './e2e', testMatch: 'f-10.spec.ts', workers: 1,
  outputDir: './tmp/f10-browser-results',
  reporter: [['list']],
  use: {
    baseURL: 'http://ui.regmeup.test', browserName: 'chromium',
    screenshot: 'only-on-failure', trace: 'retain-on-failure',
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {},
  },
});
