import { defineConfig, devices } from '@playwright/test'
const target = process.env.PLAYWRIGHT_BROWSER ?? 'chromium'
if (target !== 'chromium' && target !== 'firefox' && target !== 'webkit') {
  throw new Error('Unsupported Playwright browser: ' + target)
}
const profile = target === 'firefox' ? 'Desktop Firefox' : target === 'webkit' ? 'Desktop Safari' : 'Desktop Chrome'

export default defineConfig({
  testDir: './tests/browser',
  workers: process.env.CI ? 2 : 2,
  forbidOnly: Boolean(process.env.CI),
  use: { ...devices[profile], browserName: target, baseURL: 'http://127.0.0.1:4175',
    launchOptions: { executablePath: target === 'chromium' ? process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE : undefined },
    trace: 'retain-on-failure',
  },
  webServer: {
    command: 'node scripts/serve.mjs',
    url: 'http://127.0.0.1:4175',
    reuseExistingServer: false,
  },
})
