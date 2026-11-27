import { expect, test } from '@playwright/test'

const entries = [
  { slug: 'cultural-committee', role: 'Cultural Committee — Promotion Team Member', organization: 'Atria Institute of Technology', period: 'October 2024 – February 2025' },
  { slug: 'cia-club-robotics', role: 'Robotics Exploration — CIA Club', organization: 'Atria University', period: 'Started during the fourth semester' },
  { slug: 'ieee-ras', role: 'Design Lead / Design Coordinator and Treasurer', organization: 'IEEE RAS, Atria Institute of Technology', period: 'Starting month requires confirmation' },
  { slug: 'beyonders-studio', role: 'Research Design Intern', organization: 'Beyonders Studio', period: 'July 2026 – October 2026' },
]

test('timeline opens four substantive details and preserves factual qualifications', async ({ page }) => {
  const errors: string[] = []
  const missingFiles: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => { if (response.status() >= 400) missingFiles.push(response.url()) })
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/experience')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Learning in motion.')
  await expect(page.locator('.experience-entry')).toHaveCount(4)
  await expect(page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Experience', exact: true })).toHaveAttribute('aria-current', 'page')
  // Exercise scroll-triggered rows and progress before capturing the timeline.
  await page.locator('.experience-closing').scrollIntoViewIfNeeded()
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.screenshot({ path: 'test-results/experience-desktop.png', fullPage: true })
  for (const entry of entries) {
    await page.getByRole('link', { name: `Explore experience: ${entry.role}`, exact: true }).click()
    await expect(page).toHaveURL(new RegExp(`/experience/${entry.slug}$`))
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(entry.role)
    await expect(page.locator('.experience-facts')).toContainText(entry.organization)
    await expect(page.locator('.experience-facts')).toContainText(entry.period)
    await expect(page.getByRole('heading', { name: 'The responsibilities', exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Capabilities in context', exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Related events & projects', exact: true })).toBeAttached()
    await expect(page.locator('.experience-attachments')).toHaveCount(2)
    await expect(page.locator('.experience-attachment a')).toHaveCount(0)
    await expect(page.getByText('PHOTOGRAPH NOT PROVIDED', { exact: true })).toBeAttached()
    await expect(page.getByText('DOCUMENT NOT PROVIDED', { exact: true })).toBeAttached()
    if (entry.slug === 'cultural-committee') await expect(page.locator('.experience-responsibilities')).toContainText('REVA and Nagarjuna')
    if (entry.slug === 'ieee-ras') {
      await expect(page.locator('.experience-related')).toContainText('180+ students')
      await expect(page.locator('.experience-evidence-note')).toContainText('User-reported participation')
    }
    if (entry.slug === 'beyonders-studio') {
      await expect(page.getByRole('heading', { name: 'Internship offer letter', exact: true })).toBeAttached()
      await expect(page.getByRole('figure').filter({ has: page.getByRole('heading', { name: 'Internship offer letter', exact: true }) })).toContainText('not an internship completion certificate')
      await expect(page.locator('.experience-related')).toContainText('Personal Robo-Soccer projects remain distinct')
      await page.screenshot({ path: 'test-results/experience-internship-detail.png', fullPage: true })
    }
    await page.getByRole('link', { name: 'Back to timeline', exact: true }).click()
    await expect(page).toHaveURL(new RegExp(`/experience#${entry.slug}$`))
  }
  expect(errors).toEqual([])
  expect(missingFiles).toEqual([])
})

test('mobile and reduced-motion experience flow works by keyboard without overflow', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/experience')
  const link = page.getByRole('link', { name: 'Explore experience: Research Design Intern', exact: true })
  await link.focus()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Research Design Intern')
  await expect(page.locator('#main-content')).toBeFocused()
  await page.screenshot({ path: 'test-results/experience-mobile-detail.png', fullPage: true })
  for (const width of [320, 390, 760, 1024]) {
    await page.setViewportSize({ width, height: 900 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Detail overflow at ${width}px`).toBe(true)
  }
  await page.getByRole('link', { name: 'Back to timeline', exact: true }).click()
  await expect(link).toBeAttached()
  await page.setViewportSize({ width: 390, height: 844 })
  await page.screenshot({ path: 'test-results/experience-mobile.png', fullPage: true })
  for (const width of [320, 390, 760, 1024]) {
    await page.setViewportSize({ width, height: 900 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Timeline overflow at ${width}px`).toBe(true)
  }
})

test('detail deep links, reload, next navigation, and unknown experience paths', async ({ page }) => {
  await page.goto('/experience/ieee-ras')
  await page.reload()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(entries[2].role)
  await expect(page).toHaveTitle(/Design Lead/)
  await page.getByRole('navigation', { name: 'Experience navigation' }).getByRole('link', { name: /NEXT EXPERIENCE/ }).click()
  await expect(page).toHaveURL(/\/experience\/beyonders-studio$/)
  await page.goBack()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(entries[2].role)
  await page.goto('/experience/not-a-real-entry')
  await expect(page.getByText('404 / UNMAPPED TERRITORY', { exact: true })).toBeVisible()
})

test('attachments open and download supplied media and recover from image failure', async ({ page }) => {
  // Synthetic media is browser-intercepted in a test-only harness; no evidence files are created.
  const image = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==', 'base64')
  await page.route('**/__test__/image.png', route => route.fulfill({ contentType: 'image/png', body: image }))
  await page.route('**/__test__/broken.png', route => route.fulfill({ contentType: 'image/png', body: 'invalid image data' }))
  await page.route('**/__test__/offer-letter.pdf', route => route.fulfill({ contentType: 'application/pdf', body: '%PDF-1.4\n% AUTOMATED TEST FIXTURE ONLY\n%%EOF' }))
  await page.goto('/experience')
  await page.evaluate(async () => {
    const modulePath = '/tests/fixtures/attachment-harness.tsx'
    const { mountAttachmentFixture } = await import(modulePath)
    mountAttachmentFixture()
  })
  const harness = page.getByRole('region', { name: 'Automated attachment test fixtures' })
  await harness.scrollIntoViewIfNeeded()
  await expect(harness.getByRole('img', { name: 'Synthetic attachment test image' })).toBeVisible()
  await expect(harness.getByText('IMAGE UNAVAILABLE', { exact: true })).toBeVisible()
  const photo = harness.getByRole('figure').filter({ has: page.getByRole('heading', { name: 'Automated test photograph', exact: true }) })
  const downloadEvent = page.waitForEvent('download')
  await photo.getByRole('link', { name: 'Download Automated test photograph', exact: true }).click()
  const download = await downloadEvent
  expect(download.suggestedFilename()).toBe('image.png')
  const pdf = harness.getByRole('figure').filter({ has: page.getByRole('heading', { name: 'Internship offer letter', exact: true }) })
  await expect(pdf).toContainText('not an internship completion certificate')
  await expect(pdf.getByRole('link', { name: /Open PDF/ })).toHaveAttribute('target', '_blank')
  const popupEvent = page.waitForEvent('popup')
  await photo.getByRole('link', { name: /View photograph/ }).click()
  const popup = await popupEvent
  await popup.waitForURL('**/__test__/image.png')
  await popup.close()
  const pdfDownloadEvent = page.waitForEvent('download')
  await pdf.getByRole('link', { name: 'Download Internship offer letter', exact: true }).click()
  expect((await pdfDownloadEvent).suggestedFilename()).toBe('offer-letter.pdf')
})
