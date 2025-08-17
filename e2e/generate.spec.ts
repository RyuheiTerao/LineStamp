import { test, expect } from '@playwright/test'

test('生成開始で画像が表示されZIPが有効になる', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /生成開始/ }).click()
  // 少なくとも1枚の生成画像が表示されるまで待機
  await page.waitForSelector('img[alt^="img-"]', { timeout: 20000 })
  // ZIPダウンロードボタンが有効化される
  await expect(page.getByRole('button', { name: 'ZIPダウンロード' })).toBeEnabled()
})

test('ZIPダウンロードでファイルが取得できる', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /生成開始/ }).click()
  await page.waitForSelector('img[alt^="img-"]', { timeout: 30000 })
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'ZIPダウンロード' }).click(),
  ])
  const name = download.suggestedFilename()
  expect(name).toMatch(/line-stamps.*\.zip$/)
  const p = await download.path()
  expect(p).toBeTruthy()
  const fs = await import('fs')
  const stat = fs.statSync(p as string)
  expect(stat.size).toBeGreaterThan(0)
})
