import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const examples = [
  ['/chapters/01-first-working-program/01.01/', 'Add'],
  ['/chapters/07-ux-accessibility/07.03/', 'Add task'],
  ['/chapters/11-ai-agents/11.02/', 'Feed card'],
  ['/chapters/20-deployment/20.01/', 'Send request'],
  ['/chapters/22-capstone/22.03/', 'Assess rubric'],
] as const
for (const [url, action] of examples) {
  test('operable workbench and open drawers at 390 CSS px ' + url.split('/').filter(Boolean).at(-1), async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(url)
    const run = page.getByRole('group', { name: 'Run simulation' }).getByRole('button', { name: action, exact: true })
    await expect(run).toBeEnabled()
    await run.focus()
    await expect(run).toBeFocused()
    await page.keyboard.press('Enter')
    const next = page.getByRole('button', { name: 'Next step' })
    for (let i = 0; i < 12 && await next.isEnabled(); i += 1) await next.click()
    await expect(next).toBeDisabled()
    await page.getByText('Evidence log', { exact: true }).click()
    await page.getByText('Inspect the rule and examples', { exact: true }).click()
    await expect(page.getByRole('list', { name: 'Checkpoint log' }).getByRole('listitem').first()).toBeVisible()
    await expect.poll(() => page.evaluate(() => {
      const root = document.documentElement
      return root.scrollWidth - root.clientWidth
    })).toBe(0)
    const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
    expect(audit.violations).toEqual([])
  })
}

test('search dialog closes with Escape and restores keyboard focus', async ({ page }) => {
  await page.goto('/')
  const search = page.getByRole('button', { name: /^Search/ })
  await expect(search).toBeEnabled()
  await search.focus()
  await page.keyboard.press('Control+k')
  await expect(page.getByRole('searchbox')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(search).toBeFocused()
})

test('the layout lab shows the modeled overflow and advances the focus rail', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 })
  await page.goto('/chapters/07-ux-accessibility/07.02/')
  const run = page.getByRole('button', { name: 'Inspect keyboard path' })
  const next = page.getByRole('button', { name: 'Next step' })
  const status = page.locator('.status-strip').getByRole('status')
  await run.click()
  await next.click()
  await next.click()
  await expect(status).toHaveText('Overflow')
  await next.click()
  await expect(status).toHaveText('Cannot complete')
  await page.getByRole('switch', { name: 'Repaired fixture' }).click()
  await run.click()
  await expect(page.locator('.model-focus-rail [data-focused="true"]')).toHaveText('Task title')
  await next.click()
  await expect(page.locator('.model-focus-rail [data-focused="true"]')).toHaveText('Add task')
  await next.click()
  await next.click()
  await expect(status).toHaveText('Layout fits')
  await page.getByLabel('Model viewport').selectOption('768')
  await run.click()
  const order = page.locator('.model-focus-rail[data-showing-order="true"]')
  await expect(order).toHaveText('Task title→Add task')
  await next.click()
  await expect(page.locator('.model-focus-rail [data-focused="true"]')).toHaveText('Add task')
})

test('review evidence reflects the submitted synthetic record until the next run', async ({ page }) => {
  await page.goto('/chapters/18-security/18.03/')
  await page.getByLabel('Review fixture').selectOption('reviewed')
  await page.getByLabel('Synthetic residual issue').fill('Expiration check pending')
  await page.getByLabel('Reviewer role').fill('Release owner')
  const evidence = page.locator('.station').filter({ has: page.getByRole('heading', { name: 'Release evidence' }) })
  await expect(evidence).toContainText('Residual issue: Unrecorded')
  await page.getByRole('button', { name: 'Review controls' }).click()
  await page.getByRole('button', { name: 'Next step' }).click()
  await expect(evidence).toContainText('Residual issue: Expiration check pending')
  await expect(evidence).toContainText('Reviewer role: Release owner')
  await page.getByLabel('Synthetic residual issue').fill('Unsubmitted edit')
  await expect(evidence).not.toContainText('Unsubmitted edit')
  await page.getByRole('button', { name: 'Reset workbench' }).click()
  await expect(evidence).toContainText('Reviewer role: Unassigned')
})

test.describe('touch controls at 360 CSS px', () => {
  test.use({ hasTouch: true, viewport: { width: 360, height: 800 } })
  test('opens the chapter drawer and runs a workbench by touch', async ({ page }) => {
    const failedSegments: string[] = []
    page.on('response', response => {
      const path = new URL(response.url()).pathname
      if (path.includes('/__next.') && response.status() >= 400) failedSegments.push(path)
    })
    await page.goto('/')
    await page.getByText('Chapters', { exact: true }).tap()
    await page.getByRole('navigation', { name: 'Chapters' }).getByRole('link', { name: /Your First Working Program/ }).tap()
    await page.getByRole('link', { name: /01.01 Input, rule, output/ }).tap()
    await page.getByRole('button', { name: 'Add', exact: true }).tap()
    const next = page.getByRole('button', { name: 'Next step' })
    for (let i = 0; i < 3; i += 1) await next.tap()
    await expect(page.locator('.status-strip').getByRole('status')).toContainText('Count: 1')
    expect(failedSegments).toEqual([])
  })
})
