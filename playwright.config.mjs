import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  retries: 1,
  use: {
    baseURL: 'http://127.0.0.1:4399',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'node app/server.mjs',
    url: 'http://127.0.0.1:4399',
    reuseExistingServer: !process.env.CI,
  },
  reporter: [['list'], ['@healgate/reporter']],
});
