import { defineConfig, devices } from '@playwright/test'

const chromiumPath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: 2,
  use: { baseURL: 'http://127.0.0.1:4273', trace: 'retain-on-failure', reducedMotion: 'reduce' },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium', launchOptions: { executablePath: chromiumPath } } },
    ...(process.env.PLAYWRIGHT_TEST_WEBKIT === '1' ? [{ name: 'webkit', use: { ...devices['iPhone 13'], defaultBrowserType: 'webkit' as const } }] : []),
  ],
  webServer: {
    command: 'node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 4273 --strictPort --bypass-lock',
    url: 'http://127.0.0.1:4273',
    reuseExistingServer: false,
  },
})
