import { defineConfig, devices } from '@playwright/test';

const chromeExecutable = process.env.CHROME_EXECUTABLE_PATH;
const browserOptions = chromeExecutable ? { launchOptions: { executablePath: chromeExecutable } } : {};

/**
 * E2E contra o build de demonstração (API mockada no service worker via MSW):
 * exatamente o que vai para o deploy público.
 */
export default defineConfig({
  testDir: './tests/e2e',
  globalSetup: './tests/e2e/setup.mjs',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: 'pt-BR',
    timezoneId: 'America/Sao_Paulo',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], ...browserOptions } },
    { name: 'mobile', use: { ...devices['Pixel 7'], ...browserOptions }, testMatch: /a11y\.spec\.ts/ },
  ],
});
