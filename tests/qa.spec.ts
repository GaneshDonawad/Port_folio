import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { projects } from '../src/data/projects'
import { experiences } from '../src/data/experience'
import { credentials } from '../src/data/credentials'
import { milestones } from '../src/data/milestones'
import { readFileSync, existsSync } from 'node:fs'

test('accessibility: home semantics and contrast', async ({ page }, testInfo) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice']).analyze()
  await testInfo.attach('accessibility-home', { body: JSON.stringify(result, null, 2), contentType: 'application/json' })
  expect(result.violations.map(item => ({ id: item.id, nodes: item.nodes.map(node => ({ target: node.target, data: node.any.map(check => check.data) })) }))).toEqual([])
})

for (const path of ['/contact', '/experience', '/experience/beyonders-studio', '/projects', '/projects/corelink', '/projects/water-monitoring', '/projects/customer-churn', '/projects/yolo-object-detection', '/projects/esp32-desk-buddy', '/skills', '/credentials', '/credentials/oracle-generative-ai-professional-2025', '/credentials/intellipaat-data-science', '/achievements', '/achievements/hackathons', '/achievements/ieee-student-membership', '/achievements/microsoft-learn']) {
  test(`accessibility: ${path}`, async ({ page }, testInfo) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'best-practice']).analyze()
    await testInfo.attach('accessibility', { body: JSON.stringify(result, null, 2), contentType: 'application/json' })
    expect(result.violations.map(item => ({ id: item.id, nodes: item.nodes.map(node => ({ target: node.target, data: node.any.map(check => check.data) })) }))).toEqual([])
  })
}

test('master content, unique detail routes, registered assets, and truthful statuses agree', async ({}, testInfo) => {
  const master = readFileSync('PORTFOLIO_MASTER.md', 'utf8')
  const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, '')
  const corpus = normalize(master)
  for (const project of projects) expect(corpus).toContain(normalize(project.title))
  for (const credential of credentials) expect(corpus).toContain(normalize(credential.title))
  for (const experience of experiences) expect(corpus).toContain(normalize(experience.organization))
  expect(new Set(projects.map(item => item.slug)).size).toBe(14)
  expect(new Set(credentials.map(item => item.slug)).size).toBe(25)
  expect(new Set(milestones.map(item => item.slug)).size).toBe(17)
  expect(experiences.length).toBe(4)
  expect(projects.find(item => item.slug === 'esp32-desk-buddy')?.results).toContain('remain planned')
  expect(credentials.find(item => item.slug === 'intellipaat-data-science')?.type).toBe('Ongoing training')
  const images = [ '/images/profile/ganesh-profile.jpg', ...projects.flatMap(item => item.media.map(media => media.src)), ...experiences.flatMap(item => item.photographs.map(media => media.src)), ...credentials.flatMap(item => item.evidence.filter(file => file.kind === 'image').map(file => file.src)), ...milestones.flatMap(item => item.evidence.filter(file => file.kind === 'image').map(file => file.src)) ]
  const documents = [ '/documents/ganesh-donawad-resume.pdf', ...experiences.flatMap(item => item.documents.map(media => media.src)), ...credentials.flatMap(item => item.evidence.filter(file => file.kind === 'pdf').map(file => file.src)), ...milestones.flatMap(item => item.evidence.filter(file => file.kind === 'pdf').map(file => file.src)) ]
  expect(images.length).toBe(61)
  expect(documents.length).toBe(47)
  await testInfo.attach('asset-inventory', { body: JSON.stringify({ images: images.map(path => ({ path, available: existsSync(`public${path}`) })), documents: documents.map(path => ({ path, available: existsSync(`public${path}`) })) }, null, 2), contentType: 'application/json' })
})

test('contact concludes the portfolio with actual links and safe resume availability/download', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/contact')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Good things start')
  await expect(page.locator('.contact-email')).toHaveAttribute('href', 'mailto:ganeshdonawad007@gmail.com')
  await expect(page.locator('.contact-links > a').nth(0)).toHaveAttribute('href', 'https://github.com/GaneshDonawad')
  await expect(page.locator('.contact-links > a').nth(1)).toHaveAttribute('href', 'https://www.linkedin.com/in/ganeshdonawad')
  await expect(page.locator('.contact-resume')).toContainText('The résumé PDF has not been added yet.')
  await expect(page.locator('.contact-resume a')).toHaveAttribute('href', 'mailto:ganeshdonawad007@gmail.com?subject=Resume%20request')
  await expect(page.locator('form')).toHaveCount(0)
  await page.screenshot({ path: 'test-results/contact-desktop.png', fullPage: true })
  await page.route('**/__qa__/resume.pdf', route => route.fulfill({ contentType: 'application/pdf', body: '%PDF-1.4\n% AUTOMATED DOWNLOAD TEST ONLY\n%%EOF' }))
  await page.evaluate(async () => {
    const modulePath = '/tests/fixtures/qa-resume-harness.tsx'
    const { mountResumeFixture } = await import(modulePath)
    mountResumeFixture()
  })
  const link = page.getByRole('region', { name: 'Automated resume download test' }).getByRole('link')
  await expect(link).toHaveAttribute('download', '')
  const downloadEvent = page.waitForEvent('download')
  await link.click()
  expect((await downloadEvent).suggestedFilename()).toBe('resume.pdf')
})

test('mobile menu releases scrolling on resize and lazy anchors preserve focus', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/contact')
  await page.getByRole('button', { name: 'Open navigation' }).click()
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden')
  await page.setViewportSize({ width: 1440, height: 900 })
  await expect.poll(() => page.evaluate(() => document.body.style.overflow)).not.toBe('hidden')
  await page.setViewportSize({ width: 390, height: 844 })
  await expect(page.getByRole('button', { name: 'Open navigation' })).toHaveAttribute('aria-expanded', 'false')
  await page.goto('/skills#skill-context')
  await expect(page.locator('#skill-context')).toBeInViewport()
  await page.getByRole('button', { name: 'Power BI', exact: true }).click()
  await page.getByRole('link', { name: 'View project context for Power BI', exact: true }).click()
  await expect(page.locator('#skill-context')).toBeFocused()
  await expect(page.locator('#skill-context')).toBeInViewport()
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect(page.locator('#skill-context')).toBeInViewport()
})

test('small phones through large monitors retain readable non-overlapping layouts', async ({ page }) => {
  test.setTimeout(90000)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const path of ['/', '/contact', '/projects/water-monitoring', '/credentials/oracle-generative-ai-professional-2025', '/achievements/ieee-ras-leadership']) {
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    for (const viewport of [{ width: 320, height: 568 }, { width: 768, height: 1024 }, { width: 1366, height: 768 }, { width: 1920, height: 1080 }, { width: 2560, height: 1440 }]) {
      await page.setViewportSize(viewport)
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), { message: `${path} at ${viewport.width}px` }).toBe(true)
    }
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/contact')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Good things start')
  await page.screenshot({ path: 'test-results/contact-mobile.png', fullPage: true })
  await page.goto('/')
  const portrait = await page.locator('.portrait').boundingBox()
  const identity = await page.locator('.hero-identity').boundingBox()
  expect(portrait!.y).toBeGreaterThan(identity!.y + identity!.height)
})

test('touch-primary tablet uses vertical projects and allows scrolling over the 3D scene', async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, isMobile: true, hasTouch: true })
  const page = await context.newPage()
  await page.goto('/projects')
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
  await page.getByRole('link', { name: 'Read case study: ESP32-S3 Voice-Enabled Desk Buddy', exact: true }).tap()
  await expect(page.locator('.case-concept canvas')).toBeVisible()
  await page.locator('.case-concept').scrollIntoViewIfNeeded()
  const rect = await page.locator('.case-concept canvas').boundingBox()
  const before = await page.evaluate(() => scrollY)
  const session = await context.newCDPSession(page)
  const x = rect!.x + rect!.width / 2
  const y = Math.min(rect!.y + rect!.height - 30, 800)
  await session.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] })
  for (let offset = 25; offset <= 225; offset += 25) await session.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y - offset }] })
  await session.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before)
  await context.close()
})

test('off-screen 3D stays unloaded, demand rendering settles, and triggers clean up on navigation', async ({ page }) => {
  const sceneRequests: string[] = []
  const errors: string[] = []
  page.on('request', request => { if (request.url().includes('/src/three/DeskBuddyScene')) sceneRequests.push(request.url()) })
  page.on('pageerror', error => errors.push(error.message))
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/projects')
  await expect(page.locator('.project-showcase')).toHaveAttribute('data-layout', 'horizontal')
  expect(sceneRequests).toHaveLength(0)
  await page.getByRole('navigation', { name: 'Featured project navigation' }).getByRole('button', { name: 'Desk Buddy', exact: true }).click()
  await expect(page.locator('#featured-esp32-desk-buddy canvas')).toBeVisible()
  expect(sceneRequests.length).toBeGreaterThan(0)
  // Rendering must settle after pointer motion rather than keeping a perpetual WebGL loop.
  await page.evaluate(() => {
    const state = window as typeof window & { qaDraws: number }
    state.qaDraws = 0
    const original = WebGL2RenderingContext.prototype.drawElements
    WebGL2RenderingContext.prototype.drawElements = function (...args) { state.qaDraws++; return original.apply(this, args) }
  })
  await page.mouse.move(5, 5)
  await expect.poll(() => page.evaluate(async () => {
    const state = window as typeof window & { qaDraws: number }
    const before = state.qaDraws
    await new Promise(resolve => setTimeout(resolve, 120))
    return state.qaDraws - before
  })).toBe(0)
  await page.getByRole('link', { name: 'Read case study: ESP32-S3 Voice-Enabled Desk Buddy', exact: true }).click()
  await expect(page).toHaveURL(/\/projects\/esp32-desk-buddy$/)
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Contact', exact: true }).click()
  await expect(page.locator('canvas')).toHaveCount(0)
  expect(errors).toEqual([])
})

test('lazy route download failure keeps navigation usable and offers recovery', async ({ page }) => {
  await page.route('**/src/pages/Skills.tsx', route => route.abort('failed'))
  await page.goto('/skills')
  await expect(page.getByRole('alert')).toContainText('This section could not be opened.')
  await expect(page.getByRole('button', { name: 'Reload section' })).toBeVisible()
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects', exact: true }).click()
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Ideas, assembled.')
})
