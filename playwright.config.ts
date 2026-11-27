import { defineConfig } from '@playwright/test'

const preview = process.env.PORTFOLIO_PREVIEW === '1'

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  timeout: 60000,
  outputDir: preview ? 'test-results/preview' : 'test-results',
  use: { baseURL: preview ? 'http://127.0.0.1:4173' : 'http://127.0.0.1:5173', browserName: 'chromium', screenshot: 'only-on-failure', trace: 'retain-on-failure' },
  webServer: { command: preview ? 'npm run preview -- --host 127.0.0.1' : 'npm run dev -- --host 127.0.0.1', url: preview ? 'http://127.0.0.1:4173' : 'http://127.0.0.1:5173', reuseExistingServer: !preview, timeout: 30000 },
})
