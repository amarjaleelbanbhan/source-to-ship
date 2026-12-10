import { expect, test, type Page } from '@playwright/test'

const counter = '/chapters/01-first-working-program/01.01/'

async function finishRun(page: Page) {
  const next = page.getByRole('button', { name: /^(Next step|Continue)$/ })
  while (await next.isEnabled()) await next.click()
}

test('the file model shows only the files selected for the next load', async ({ page }) => {
  await page.goto('/chapters/04-software-web/04.01/')
  const workbench = page.getByRole('region', { name: 'Simulation workbench' })
  const files = workbench.locator('.station').filter({ hasText: 'Files for the next load' })
  await expect(files.getByRole('listitem')).toHaveText(['index.html', 'style.css', 'app.js'])
  await workbench.getByRole('switch', { name: 'CSS present' }).click()
  await workbench.getByRole('switch', { name: 'JavaScript present' }).click()
  await expect(files.getByRole('listitem')).toHaveText(['index.html'])
  await workbench.getByRole('button', { name: 'Load', exact: true }).click()
  await finishRun(page)
  await workbench.getByRole('button', { name: 'Press Add', exact: true }).click()
  await finishRun(page)
  await expect(workbench.getByRole('status')).toContainText('Count unchanged')
})

test('prediction feedback compares the recorded choice with the completed run', async ({ page }) => {
  await page.goto(counter)
  const workbench = page.getByRole('region', { name: 'Simulation workbench' })
  await workbench.getByText('Record a prediction', { exact: true }).click()
  const prediction = workbench.getByRole('combobox', { name: 'What do you expect to happen?' })
  await prediction.selectOption('Count unchanged')
  await workbench.getByRole('button', { name: 'Add', exact: true }).click()
  await finishRun(page)
  await expect(workbench.getByText(/Prediction: Count unchanged.*Observed: Count increases.*Mismatch/)).toBeVisible()
  await workbench.getByRole('textbox', { name: 'Step' }).fill('2')
  await expect(workbench.getByText('Inputs edited.', { exact: false })).toBeVisible()
  await expect(prediction).toHaveValue('')
  await page.getByText('Completion evidence', { exact: true }).click()
  await expect(page.getByText('increased · Run completed', { exact: true })).toBeVisible()
})

test('the record checks still reject a string and blank title after a valid insert', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 840 })
  await page.goto('/chapters/08-system-design/08.02/')
  const workbench = page.getByRole('region', { name: 'Simulation workbench' })
  const apply = workbench.getByRole('button', { name: 'Apply candidate' })
  const candidate = workbench.getByRole('combobox', { name: 'Candidate' })
  await apply.click()
  await finishRun(page)
  const accepted = workbench.locator('.station').filter({ hasText: 'Accepted records' })
  await expect(accepted.getByRole('listitem')).toHaveCount(3)
  for (const [input, result] of [['string', 'Expected boolean'], ['blank', 'Invalid title']]) {
    await candidate.selectOption(input)
    await apply.click()
    await finishRun(page)
    await expect(workbench.getByRole('status')).toContainText(result)
    await expect(accepted.getByRole('listitem')).toHaveCount(3)
  }
})

test('the terms link identifies the current page and has a full mobile target', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/terms/')
  const terms = page.getByRole('link', { name: 'Technical terms', exact: true }).first()
  await expect(terms).toHaveAttribute('aria-current', 'page')
  const bounds = await terms.boundingBox()
  expect(bounds?.height).toBeGreaterThanOrEqual(24)
})
