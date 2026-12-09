import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { lessonUrl, readCatalog } from '../../src/course/catalog'

const origin = 'https://source-to-ship.vercel.app'

test('About navigation and attribution work by keyboard at 320 CSS px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 780 })
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()

  const aboutLink = page.getByRole('link', { name: 'About', exact: true })
  await aboutLink.focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/about\/$/)
  await expect(aboutLink).toHaveAttribute('aria-current', 'page')
  const about = page.getByRole('main')
  await expect(about.getByRole('heading', { name: 'About Source to Ship' })).toBeVisible()
  await expect(about).toContainText('Amar Jaleel, a computer science student and software developer from Pakistan')
  const inventory = about.getByLabel('Course inventory')
  await expect(inventory.locator('dt')).toHaveText(['Chapters', 'Lessons', 'Simulation modes', 'Engineering workbenches'])
  await expect(inventory.locator('dd')).toHaveText(['22', '75', '75', '22'])
  await expect(about.getByRole('link', { name: 'Amar Jaleel on GitHub' })).toHaveAttribute('href', 'https://github.com/amarjaleelbanbhan')
  await expect(about.getByRole('link', { name: 'Amar Jaleel’s portfolio' })).toHaveAttribute('href', 'https://amarjaleel.me')
  await expect(about.getByRole('link', { name: 'Report an issue' })).toHaveAttribute('href', 'https://github.com/amarjaleelbanbhan/source-to-ship/issues/new')
  await expect(about.getByRole('link', { name: 'Project repository' })).toHaveAttribute('href', 'https://github.com/amarjaleelbanbhan/source-to-ship')
  await expect(page.evaluate(() => document.documentElement.scrollWidth)).resolves.toBe(320)
  const audit = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
  expect(audit.violations).toEqual([])
  await about.getByRole('link', { name: 'Start lesson 01.01' }).click()
  await expect(page).toHaveURL(/\/chapters\/01-first-working-program\/01\.01$/)
  await expect(page.getByRole('heading', { name: '01.01 · Input, rule, output' })).toBeVisible()
  const footer = page.getByRole('contentinfo')
  await expect(footer).toContainText('Source to Ship · Created by Amar Jaleel')
  await footer.getByRole('link', { name: 'Amar Jaleel', exact: true }).click()
  await expect(page).toHaveURL(/\/about\/$/)
})

test('the static export serves About metadata, share assets, sitemap, robots, and a usable 404', async ({ page, request }) => {
  expect((await page.goto('/about/'))?.status()).toBe(200)
  await expect(page).toHaveTitle('About · Source to Ship')
  await expect(page.locator('meta[name="author"]')).toHaveAttribute('content', 'Amar Jaleel')
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /creator of Source to Ship/)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', origin + '/about/')
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', 'Source to Ship')
  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', 'About · Source to Ship')
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', origin + '/social-card.png')
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image')
  const icon = await page.locator('link[rel="icon"]').getAttribute('href')
  if (!icon) throw new Error('Missing exported site icon URL')
  expect((await request.get(icon)).headers()['content-type']).toContain('image/svg+xml')
  expect((await request.get('/social-card.png')).headers()['content-type']).toBe('image/png')

  const robots = await request.get('/robots.txt')
  expect(robots.ok()).toBe(true)
  expect(await robots.text()).toContain('Sitemap: ' + origin + '/sitemap.xml')
  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.ok()).toBe(true)
  const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
  const paths = ['/', '/terms/', '/about/', ...readCatalog().flatMap(chapter => [
    '/chapters/' + chapter.slug + '/',
    ...chapter.lessons.map(lesson => lessonUrl(chapter.slug, lesson.id)),
  ])]
  expect(urls.sort()).toEqual(paths.map(path => origin + path).sort())

  expect((await page.goto('/missing-field-manual-page/'))?.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible()
  await page.getByRole('link', { name: 'Return to the field manual' }).click()
  await expect(page.getByRole('heading', { name: 'Source to Ship' })).toBeVisible()
})
