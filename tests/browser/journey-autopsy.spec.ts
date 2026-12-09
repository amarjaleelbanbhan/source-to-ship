import { expect, test } from '@playwright/test'

test('copy buttons write the actual prompt and starter source', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/chapters/01-first-working-program/01.01/')
  const practice = page.locator('details').filter({ has: page.getByText('Independent practice', { exact: true }) })
  await practice.locator('summary').click()
  const source = await practice.locator('pre').textContent()
  expect(source).toContain('<!doctype html>')
  await practice.getByRole('button', { name: 'Copy code' }).click()
  await expect(practice.getByRole('status')).toHaveText('Code copied')
  // Windows can normalize clipboard newlines to CRLF.
  expect((await page.evaluate(() => navigator.clipboard.readText())).replaceAll('\r\n', '\n')).toBe(source)
  const ai = page.locator('details').filter({ has: page.getByText('AI collaboration prompt', { exact: true }) })
  await ai.locator('summary').click()
  await ai.getByRole('button', { name: 'Copy prompt' }).click()
  await expect(ai.getByRole('status')).toHaveText('Prompt copied')
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(await ai.locator('blockquote').textContent())
})

for (const [slug, lesson, title, text] of [
  ['16-testing', '16.01', 'Worked title-rule test', 'title.test.js'],
  ['19-ci-cd', '19.01', 'Learner workflow example', 'npm ci'],
  ['22-capstone', '22.03', 'Rubric and review', 'Understanding and independent reasoning (25 points)'],
] as const) {
  test('authored practice material is reachable in ' + lesson, async ({ page }) => {
    await page.goto('/chapters/' + slug + '/' + lesson + '/')
    const practice = page.locator('details').filter({ has: page.getByText('Independent practice', { exact: true }) })
    await expect(practice.getByRole('heading', { name: title })).toBeHidden()
    await practice.locator('summary').click()
    await expect(practice.getByRole('heading', { name: title })).toBeVisible()
    await expect(practice).toContainText(text)
  })
}
