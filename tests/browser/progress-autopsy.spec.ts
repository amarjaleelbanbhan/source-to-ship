import { expect, test } from '@playwright/test'
import { progressKey } from '../../src/course/progress'

const counter = '/chapters/01-first-working-program/01.01/'
const files = '/chapters/04-software-web/04.01/'

test('sequential writes in concurrent tabs retain each lesson, and clearing updates both tabs', async ({ context, page }) => {
  const second = await context.newPage()
  await page.goto(counter)
  await second.goto(files)
  for (const tab of [page, second]) {
    await expect(tab.getByRole('button', { name: /^Search/ })).toBeEnabled()
    await tab.getByText('Completion evidence', { exact: true }).click()
  }
  await page.getByRole('checkbox', { name: /External practice/ }).check()
  await expect.poll(() => page.evaluate(key => localStorage.getItem(key), progressKey)).toContain('"attested":true')
  await second.getByRole('checkbox', { name: /External practice/ }).check()
  const saved = await second.evaluate(key => JSON.parse(localStorage.getItem(key) ?? '{}'), progressKey)
  expect(saved.lessons).toMatchObject({ '01.01': { attested: true }, '04.01': { attested: true } })
  await second.getByRole('button', { name: 'Clear saved progress' }).click()
  await second.getByRole('dialog').getByRole('button', { name: 'Clear progress' }).click()
  await expect(page.getByRole('checkbox', { name: /External practice/ })).not.toBeChecked()
  await expect(second.getByRole('checkbox', { name: /External practice/ })).not.toBeChecked()
})

test('reviewing a previously scored run cannot recreate cleared progress', async ({ page }) => {
  await page.goto(counter)
  await page.getByText('Record a prediction', { exact: true }).click()
  await page.getByLabel('What do you expect to happen?').selectOption('Count increases')
  await page.getByRole('button', { name: 'Add', exact: true }).click()
  const next = page.getByRole('button', { name: 'Next step' })
  for (let index = 0; index < 3; index += 1) await next.click()
  await expect.poll(() => page.evaluate(key => localStorage.getItem(key), progressKey)).toContain('increased')
  await page.getByRole('button', { name: 'Clear saved progress' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Clear progress' }).click()
  await page.getByText('Trace controls', { exact: true }).click()
  await page.getByRole('button', { name: 'Previous step' }).click()
  await next.click()
  await page.getByText('Evidence log', { exact: true }).click()
  await page.getByLabel('Which event explains the outcome?').selectOption({ label: '3. Within limit' })
  await page.getByRole('button', { name: 'Check explanation' }).click()
  await expect(page.getByText('That event explains the result.')).toBeVisible()
  expect(await page.evaluate(key => localStorage.getItem(key), progressKey)).toBeNull()
})
