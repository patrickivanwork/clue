import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  //retries: 1,
  timeout: 30000,
  expect: { timeout: 5000 },
  //globalSetup: './global-setup.ts',
  use: {
    baseURL: 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    //storageState: './utils/auth-state.json',
    headless: true,
    viewport: { width: 1280, height: 720 },
    actionTimeout: 10000,
    ignoreHTTPSErrors: true,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    // { name: 'firefox', use: { ...devices['Desktop Firefox'] }},
    // {name: 'webkit', use: { ...devices['Desktop Safari'] }}
  ],
  reporter: [['list'],['html']],
});
