import { expect, test } from '@playwright/test'

test('completes words practice and keeps history after reload', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'れんしゅう' }).click()
  await page.getByRole('button', { name: 'ことば' }).click()

  const stage = page.getByTestId('typing-stage')
  await stage.click()
  await page.keyboard.type('nekoinukumasushiringo')

  await expect(page.getByRole('heading', { name: 'けっか' })).toBeVisible()
  await expect(page.getByText('50 てん')).toBeVisible()

  await page.getByRole('button', { name: 'ほーむ' }).click()
  await page.getByRole('button', { name: 'きろく' }).click()
  await expect(page.getByText('words / 50てん')).toBeVisible()

  await page.reload()
  await page.getByRole('button', { name: 'きろく' }).click()
  await expect(page.getByText('words / 50てん')).toBeVisible()
})
