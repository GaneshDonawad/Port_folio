import { expect, test } from '@playwright/test'

test('desktop story: intro, 3D, factual content, navigation, and missing assets', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error' || message.text().includes('Invalid scope')) errors.push(message.text()) })
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/')
  await page.keyboard.press('Escape')
  await expect(page.locator('.opening')).toHaveCount(0)
  await expect(page.getByRole('heading', { level: 1 })).toContainText('GANESH')
  await expect(page.locator('canvas')).toBeVisible()
  await page.locator('canvas').hover()
  await page.locator('canvas').screenshot({ path: 'test-results/interactive-lattice.png' })
  await expect(page.getByRole('img', { name: 'Portrait placeholder for Ganesh Donawad' })).toBeVisible()
  await page.getByRole('button', { name: 'Résumé' }).click()
  await expect(page.getByRole('status')).toContainText('résumé will be added soon')
  await page.getByRole('button', { name: 'Résumé' }).click()
  await page.screenshot({ path: 'test-results/desktop-home.png', fullPage: true })
  await page.getByRole('link', { name: 'About', exact: true }).click()
  await expect(page).toHaveURL(/#about$/)
  await expect(page.getByRole('heading', { name: 'Curiosity is the input. Building is the output.' })).toBeInViewport()
  await expect(page.getByText('8.56', { exact: false })).toBeVisible()
  for (const section of ['Experience', 'Projects', 'Skills', 'Credentials', 'Achievements', 'Contact']) {
    await page.getByRole('navigation').getByRole('link', { name: section, exact: true }).click()
    await expect(page).toHaveURL(new RegExp(`/${section.toLowerCase()}$`))
    if (section === 'Experience') await expect(page.getByRole('heading', { level: 1 })).toContainText('Learning in motion.')
    else if (section === 'Projects') await expect(page.getByRole('heading', { level: 1 })).toContainText('Ideas, assembled.')
    else if (section === 'Skills') await expect(page.getByRole('heading', { level: 1 })).toContainText('A toolkit for ideas.')
    else if (section === 'Credentials') await expect(page.getByRole('heading', { level: 1 })).toContainText('Learning, with intent.')
    else if (section === 'Achievements') await expect(page.getByRole('heading', { level: 1 })).toContainText('Beyond the build.')
    else if (section === 'Contact') await expect(page.getByRole('heading', { level: 1 })).toContainText('Good things start')
  }
  await expect(page.locator('.contact-email')).toHaveAttribute('href', 'mailto:ganeshdonawad007@gmail.com')
  await page.getByRole('link', { name: 'Home', exact: true }).click()
  await expect(page.locator('.opening')).toHaveCount(0)
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true)
  expect(errors).toEqual([])
})

test('mobile navigation supports keyboard and layouts do not overflow', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await expect(page.locator('.opening')).toHaveCount(0)
  await expect(page.getByRole('img', { name: 'A static diagram of connected computation layers' })).toBeVisible()
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await expect(page.getByRole('button', { name: 'Close navigation' })).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: 'Open navigation' })).toBeFocused()
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Projects', exact: true }).click()
  await expect(page).toHaveURL(/\/projects$/)
  await expect(page.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false')
  await page.getByRole('button', { name: 'Open navigation' }).click()
  await page.getByRole('navigation').getByRole('link', { name: 'Home', exact: true }).click()
  await page.screenshot({ path: 'test-results/mobile-home.png', fullPage: true })
  for (const width of [320, 390, 760, 1024, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), `No overflow at ${width}px`).toBe(true)
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await page.locator('.scene-wrap').scrollIntoViewIfNeeded()
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(page.locator('canvas')).toBeVisible()
  await page.locator('canvas').screenshot({ path: 'test-results/mobile-interactive-lattice.png' })
  await page.screenshot({ path: 'test-results/mobile-interactive-home.png', fullPage: true })
})

test('direct project detail, unknown route, and automatic intro completion', async ({ page }) => {
  await page.goto('/projects/corelink')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('CoreLink — AI-Powered Recruitment Platform')
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Technical implementation', exact: true })).toBeAttached()
  await page.goto('/unknown-route')
  await expect(page.getByText('404 / UNMAPPED TERRITORY')).toBeVisible()
  await page.getByRole('link', { name: 'Back to home' }).click()
  await expect(page.locator('.opening')).toHaveCount(0, { timeout: 2200 })
  await page.reload()
  await expect(page.locator('.opening')).toHaveCount(0)
})

test('WebGL failure leaves the hero and navigation usable', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type: string, ...args: unknown[]) {
      if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') return null
      return Reflect.apply(original, this, [type, ...args])
    } as typeof original
  })
  await page.goto('/')
  await page.keyboard.press('Escape')
  await expect(page.getByRole('img', { name: 'A static diagram of connected computation layers' })).toBeVisible()
  await page.getByRole('link', { name: 'View projects' }).click()
  await expect(page).toHaveURL(/\/projects$/)
})
