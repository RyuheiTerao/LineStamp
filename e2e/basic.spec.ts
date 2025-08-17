import { test, expect } from '@playwright/test'

test('トップページが表示される', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: '基本設定' })).toBeVisible()
  await expect(page.getByRole('heading', { name: '自動生成' })).toBeVisible()
})

