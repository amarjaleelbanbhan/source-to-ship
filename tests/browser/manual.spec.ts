import { expect, test, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { lessonUrl, readCatalog } from '../../src/course/catalog'

const http = '/chapters/04-software-web/04.04/'
const counter = '/chapters/01-first-working-program/01.01/'
async function stepThrough(page: Page) {
  const step = page.getByRole('button', { name: /^(Next step|Continue)$/ })
  for (let index = 0; index < 12; index += 1) {
    if (await step.isDisabled()) return
    await step.click()
  }
  throw new Error('Trace did not settle within twelve checkpoints')
}

test('all authored routes resolve and every workbench emits evidence', async ({ page }) => {
  test.setTimeout(260_000)
  const errors: string[] = []
  const external: string[] = []
  const policyErrors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error' && /content security policy/i.test(message.text())) {
      policyErrors.push(message.text())
    }
  })
  page.on('request', request => {
    if (!request.url().startsWith('http://127.0.0.1:4175/') && !request.url().startsWith('data:')) external.push(request.url())
  })
  for (const chapter of readCatalog()) {
    const response = await page.goto('/chapters/' + chapter.slug + '/')
    expect(response?.status()).toBe(200)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(chapter.title)
    for (const lesson of chapter.lessons) {
      const entry = await page.goto(lessonUrl(chapter.slug, lesson.id))
      expect(entry?.status()).toBe(200)
      await expect(page.getByRole('heading', { level: 1 })).toContainText(lesson.title)
      await page.getByRole('group', { name: 'Run simulation' }).getByRole('button').first().click()
      await stepThrough(page)
      await page.getByText('Evidence log', { exact: true }).click()
      await expect(page.getByRole('list', { name: 'Checkpoint log' }).getByRole('listitem').last()).toHaveText(/\S/)
    }
  }
  const missing = await page.goto('/chapters/not-a-chapter/00.00/')
  expect(missing?.status()).toBe(404)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('not found')
  await page.goto('/terms/')
  await expect(page.getByRole('heading', { name: 'Technical terms', exact: true })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Authentication and SQL', exact: true })).toBeVisible()
  expect(errors).toEqual([])
  expect(external).toEqual([])
  expect(policyErrors).toEqual([])
})

test('HTTP denial protects the ledger and a corrected input commits once', async ({ page }) => {
  await page.goto(http)
  await page.getByRole('switch', { name: 'Token valid' }).click()
  await page.getByRole('switch', { name: 'Create permission' }).click()
  await page.getByRole('textbox', { name: 'Task title' }).fill('')
  await page.getByRole('button', { name: 'Send POST' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('button', { name: 'Send POST' })).toBeDisabled()
  await stepThrough(page)
  const rows = page.getByRole('table', { name: 'Simulated SQL ledger' }).getByRole('row')
  await expect(rows).toHaveCount(3)
  await page.getByText('Raw HTTP and SQL', { exact: true }).click()
  await expect(page.getByText('No SQL attempted', { exact: true })).toBeVisible()
  await expect(page.locator('pre').filter({ hasText: 'WWW-Authenticate: Bearer' })).toBeVisible()
  await page.getByRole('switch', { name: 'Token valid' }).click()
  await page.getByRole('switch', { name: 'Create permission' }).click()
  await page.getByRole('textbox', { name: 'Task title' }).fill(" Read Sam's notes ")
  await page.getByRole('button', { name: 'Send POST' }).click()
  await stepThrough(page)
  await expect(rows).toHaveCount(4)
  await expect(rows.last()).toContainText("Read Sam's notes")
  await expect(page.locator('pre').filter({ hasText: 'VALUES ($1)' })).toContainText('$1 = "Read Sam\'s notes"')
  await page.getByText('Trace controls', { exact: true }).click()
  await page.getByRole('button', { name: 'Previous step' }).click()
  await page.getByRole('button', { name: 'Next step' }).click()
  await expect(rows).toHaveCount(4)
})

test('keyboard search and earned progress survive reload', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: /^Search/ })).toBeEnabled()
  await page.keyboard.press('Control+k')
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.getByRole('searchbox').fill('01.01')
  await page.getByRole('dialog').getByRole('link', { name: /01.01/ }).focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(url => url.pathname.replace(/\/$/, '') === counter.slice(0, -1))
  await page.getByText('Record a prediction', { exact: true }).click()
  await page.getByLabel('Step', { exact: true }).fill('4')
  await page.getByLabel('What do you expect to happen?').selectOption('Count increases')
  await page.getByRole('button', { name: 'Add', exact: true }).click()
  await stepThrough(page)
  await page.getByText('Evidence log', { exact: true }).click()
  await page.getByLabel('Which event explains the outcome?').selectOption({ label: '3. Within limit' })
  await page.getByRole('button', { name: 'Check explanation' }).click()
  await expect(page.getByText('That event explains the result.')).toBeVisible()
  await page.getByLabel('What do you expect to happen?').selectOption('Count unchanged')
  await page.getByRole('button', { name: 'Add', exact: true }).click()
  await stepThrough(page)
  await page.getByLabel('Which event explains the outcome?').selectOption({ label: '3. Limit reached' })
  await page.getByRole('button', { name: 'Check explanation' }).click()
  await page.getByText('Completion evidence', { exact: true }).click()
  await expect(page.getByText('Simulation evidence verified', { exact: true })).toBeVisible()
  await page.getByRole('checkbox', { name: /External practice/ }).check()
  await page.reload()
  await expect(page.getByText('Count: 0', { exact: true })).toBeVisible()
  await page.getByText('Completion evidence', { exact: true }).click()
  await expect(page.getByText('Simulation evidence verified', { exact: true })).toBeVisible()
  await expect(page.getByRole('checkbox', { name: /External practice/ })).toBeChecked()
})

test('mobile, tablet and desktop remain operable with reduced motion', async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const width of [320, 360, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto(http)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await page.getByRole('button', { name: 'Send POST' }).click()
    await stepThrough(page)
    await expect(page.getByRole('table').getByRole('row').last()).toContainText('Write tests')
    expect(await page.locator('.paper-ticket').evaluate(node => getComputedStyle(node).transitionDuration)).toBe('0s')
    if (width === 360 || width === 1440) await page.screenshot({ path: info.outputPath('http-ledger-' + width + '.png'), fullPage: true })
  }
  const report = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
  expect(report.violations.map(item => item.id)).toEqual([])
})

test('an ignored instruction can pass permissions and fail review', async ({ page }, info) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/chapters/11-ai-agents/11.02/')
  await page.getByRole('button', { name: 'Feed card' }).click()
  await stepThrough(page)
  await expect(page.getByText('1 denied', { exact: true })).toBeVisible()
  await expect(page.locator('.permission-blade')).toHaveAttribute('data-lowered', 'true')
  await page.getByLabel('Permissions').selectOption('all')
  await page.getByRole('button', { name: 'Feed card' }).click()
  await stepThrough(page)
  await expect(page.getByText('1 accepted · 1 defects', { exact: true })).toBeVisible()
  await expect(page.locator('.permission-blade')).toHaveAttribute('data-lowered', 'false')
  await page.screenshot({ path: info.outputPath('agent-gate.png'), fullPage: true })
})

test('failed preview protects production and verified preview may promote', async ({ page }, info) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/chapters/20-deployment/20.02/')
  await page.getByLabel('First failure').selectOption('preview')
  await page.getByRole('button', { name: 'Start candidate' }).click()
  await stepThrough(page)
  await page.getByRole('button', { name: 'Promote' }).click()
  await stepThrough(page)
  await expect(page.getByText('Serving C1', { exact: true })).toBeVisible()
  await page.getByLabel('First failure').selectOption('none')
  await page.getByRole('button', { name: 'Start candidate' }).click()
  await stepThrough(page)
  await page.getByRole('button', { name: 'Promote' }).click()
  await expect(page.getByText('Serving C2', { exact: true })).toBeVisible()
  await page.screenshot({ path: info.outputPath('deployment.png'), fullPage: true })
})

test('task list refuses blank and records completion once', async ({ page }) => {
  await page.goto('/chapters/01-first-working-program/01.04/')
  await page.getByLabel('Task title').fill('   ')
  await page.getByRole('button', { name: 'Add task' }).click()
  await stepThrough(page)
  await expect(page.getByText('Done: 0/0', { exact: true }).first()).toBeVisible()
  await expect(page.getByLabel('Task to mark done')).toHaveValue('')
  await page.getByLabel('Task title').fill('Read notes')
  await page.getByRole('button', { name: 'Add task' }).click()
  await stepThrough(page)
  await page.getByLabel('Task to mark done').selectOption({ label: 'Read notes · task 1' })
  for (let index = 0; index < 2; index += 1) {
    await page.getByRole('button', { name: 'Mark done' }).click()
    await stepThrough(page)
    await expect(page.getByText('Done: 1/1', { exact: true }).first()).toBeVisible()
  }
})

test('browser storage is origin-scoped in its model', async ({ page }) => {
  await page.goto('/chapters/04-software-web/04.05/')
  await page.getByLabel('Storage target').selectOption('browser')
  await page.getByRole('button', { name: 'Save synthetic title' }).click()
  await stepThrough(page)
  await expect(page.getByRole('region', { name: 'Simulation workbench' }).getByText('Read notes', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Switch origin' }).click()
  await stepThrough(page)
  await expect(page.getByText('Origin B', { exact: true }).first()).toBeVisible()
  await expect(page.getByRole('region', { name: 'Simulation workbench' }).getByText('Read notes', { exact: true })).toHaveCount(0)
})

test('context cartridge omission is reversible', async ({ page }) => {
  await page.goto('/chapters/02-ai-literacy/02.02/')
  await page.getByRole('switch', { name: 'Boundary card' }).click()
  await page.getByRole('button', { name: 'Pack', exact: true }).click()
  await stepThrough(page)
  await expect(page.getByText('Omitted: Boundary', { exact: true })).toBeVisible()
  await page.getByRole('switch', { name: 'Code card' }).click()
  await page.getByRole('button', { name: 'Pack', exact: true }).click()
  await stepThrough(page)
  await expect(page.getByText('Loaded: Goal, Boundary', { exact: true })).toBeVisible()
})

test('a rejected promise clears stale outputs', async ({ page }) => {
  await page.goto('/chapters/03-programming-thinking/03.05/')
  await page.getByRole('button', { name: 'Load', exact: true }).click()
  await stepThrough(page)
  await expect(page.locator('section.station').filter({ has: page.getByRole('heading', { name: 'Tasks', exact: true }) }).getByText('Tasks: 2', { exact: true }).first()).toBeVisible()
  await page.getByRole('switch', { name: 'Promise fulfills' }).click()
  await page.getByRole('button', { name: 'Load', exact: true }).click()
  await expect(page.getByText('Tasks: —', { exact: true })).toBeVisible()
  await stepThrough(page)
  await expect(page.locator('section.station').getByText('Load failed', { exact: true }).first()).toBeVisible()
  await expect(page.locator('section.station').getByText('Tasks: 2', { exact: true })).toHaveCount(0)
})

test('failed save retains the draft and retry clears it after commit', async ({ page }) => {
  await page.goto('/chapters/07-ux-accessibility/07.03/')
  const draft = page.getByLabel('Task title', { exact: true })
  const action = page.getByRole('button', { name: 'Add task', exact: true })
  await page.getByRole('switch', { name: 'Save works' }).click()
  await action.click()
  await stepThrough(page)
  await expect(draft).toHaveValue('Read notes')
  await expect(page.getByText('Could not save. Try again.', { exact: true }).first()).toBeVisible()
  await page.getByRole('switch', { name: 'Save works' }).click()
  await action.click()
  await stepThrough(page)
  await expect(draft).toHaveValue('')
  await expect(page.getByText('Read notes', { exact: true })).toBeVisible()
  await action.click()
  await stepThrough(page)
  await expect(draft).toBeFocused()
  await expect(draft).toHaveAccessibleName('Task title')
  await expect(draft).toHaveAccessibleDescription('Enter a task title')
  await expect(page.getByText('Read notes', { exact: true })).toHaveCount(1)
})

test('an unstaged edit survives the modeled commit', async ({ page }) => {
  await page.goto('/chapters/10-git-github/10.01/')
  await page.getByRole('button', { name: 'Edit file' }).click()
  await page.getByRole('button', { name: 'Stage file' }).click()
  await page.getByLabel('File contents to edit').selectOption('B')
  await page.getByRole('button', { name: 'Edit file' }).click()
  await page.getByRole('button', { name: 'Commit', exact: true }).click()
  await stepThrough(page)
  await expect(page.getByText('C1: A', { exact: true })).toBeVisible()
  await expect(page.getByText('Unstaged B remains', { exact: true }).first()).toBeVisible()
})

test('breakpoint stops playback before applying a write', async ({ page }) => {
  await page.goto('/chapters/14-debugging/14.02/')
  await page.getByRole('combobox', { name: 'Breakpoint', exact: true }).selectOption('Write')
  await page.getByRole('button', { name: 'Run trace' }).click()
  await page.getByText('Trace controls', { exact: true }).click()
  await page.getByRole('button', { name: 'Play trace' }).click()
  await expect(page.getByRole('button', { name: 'Continue', exact: true })).toBeVisible()
  await expect(page.getByText('Rows unchanged', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Continue', exact: true }).click()
  await expect(page.locator('section.station').getByText('Wrote #3', { exact: true })).toBeVisible()
})

test('an unknown progress schema is preserved until an explicit reset', async ({ page }) => {
  const value = '{"version":99,"lessons":{}}'
  await page.addInitScript(raw => {
    if (localStorage.getItem('fixture-seeded') === null) {
      localStorage.setItem('fixture-seeded', 'yes')
      localStorage.setItem('source-to-ship:progress:v1', raw)
    }
  }, value)
  await page.goto(counter)
  await expect(page.getByText('Progress can’t be saved in this browser.', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Add', exact: true }).click()
  await stepThrough(page)
  await expect(page.locator('section.station').getByText('Count: 1', { exact: true }).first()).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('source-to-ship:progress:v1'))).toBe(value)
  await page.getByRole('button', { name: 'Clear saved progress' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Clear progress' }).click()
  expect(await page.evaluate(() => localStorage.getItem('source-to-ship:progress:v1'))).toBeNull()
  expect(await page.evaluate(() => localStorage.getItem('fixture-seeded'))).toBe('yes')
})

test('a title is rendered as text under the deployment security headers', async ({ page }) => {
  const response = await page.goto(http)
  expect(await response?.headerValue('content-security-policy')).toContain("connect-src 'self'")
  expect(await response?.headerValue('content-security-policy')).toContain("script-src 'self' 'unsafe-inline'")
  expect(await response?.headerValue('x-content-type-options')).toBe('nosniff')
  const literal = '<strong>Practice title</strong>'
  await page.getByRole('textbox', { name: 'Task title' }).fill(literal)
  await page.getByRole('button', { name: 'Send POST' }).click()
  await stepThrough(page)
  const task = page.getByRole('table', { name: 'Simulated SQL ledger' }).getByRole('row').last()
  await expect(task).toContainText(literal)
  await expect(task.locator('strong')).toHaveCount(0)
})

test('capstone integrity veto overrides a high score', async ({ page }, info) => {
  await page.goto('/chapters/22-capstone/22.03/')
  const input = page.getByRole('combobox', { name: 'Rubric fixture' })
  const action = page.getByRole('button', { name: 'Assess rubric' })
  await input.selectOption('critical')
  await action.click()
  await stepThrough(page)
  await expect(page.locator('.status-strip').getByRole('status')).toHaveText('Completion held')
  await page.screenshot({ path: info.outputPath('capstone-audit.png'), fullPage: true })
  await page.setViewportSize({ width: 320, height: 900 })
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  await input.selectOption('passing')
  await action.click()
  await stepThrough(page)
  await expect(page.locator('.status-strip').getByRole('status')).toHaveText('Score threshold met; verify independent exercise')
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(320)
  await page.getByText('Completion evidence', { exact: true }).click()
  await expect(page.getByText('Simulation evidence incomplete', { exact: true })).toBeVisible()
})

test('blocked browser storage still permits a lesson run', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() { throw new DOMException('Storage blocked', 'SecurityError') },
    })
  })
  await page.goto(counter)
  await expect(page.getByText('Progress can’t be saved in this browser.', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Add', exact: true }).click()
  await stepThrough(page)
  await expect(page.locator('section.station').getByText('Count: 1', { exact: true }).first()).toBeVisible()
})
