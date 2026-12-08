import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

const envFile = process.env.TEST_ENV_FILE || '.env.test';
dotenv.config({ path: resolve(envFile) });

const baseURL = process.env.TEST_BASE_URL || 'http://127.0.0.1:3000';
const storageStatePath = process.env.TEST_STORAGE_STATE
  ? resolve(process.env.TEST_STORAGE_STATE)
  : undefined;

if (storageStatePath && !existsSync(storageStatePath)) {
  throw new Error(`TEST_STORAGE_STATE 指向的文件不存在：${storageStatePath}`);
}

export default defineConfig({
  testDir: './tests',
  outputDir: 'test-results',
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],
  use: {
    baseURL,
    ignoreHTTPSErrors: process.env.TEST_IGNORE_HTTPS_ERRORS === 'true',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        storageState: storageStatePath,
      },
    },
  ],
});
