import { defineConfig } from 'vitest/config'
import path from 'node:path'

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: [],
    exclude: [
      'node_modules/**',
      'dist/**',
      'build/**',
      'e2e/**',
    ],
  },
})
