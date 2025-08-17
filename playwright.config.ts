import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: 'e2e',
  timeout: 30_000,
  use: { baseURL: 'http://localhost:3000' },
  webServer: [
    {
      command: 'sh -c "npm run build && npm run start"',
      port: 3000,
      reuseExistingServer: true,
      cwd: process.cwd(),
      timeout: 120_000,
    },
  ],
})
