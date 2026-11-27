import { expect, test } from '@playwright/test'
import { credentials } from '../src/data/credentials'
import { milestones } from '../src/data/milestones'
import { existsSync, readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'

test('skills connect supplied technologies to existing work without proficiency scores', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/skills')
  await expect(page.locator('.skill-group')).toHaveCount(5)
  for (const skill of ['Python', 'SQL', 'C', 'Java', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'NumPy', 'Power BI', 'CNN', 'OpenCV', 'Docker', 'Linux', 'ESP32-S3']) {
    await expect(page.getByRole('button', { name: skill, exact: true })).toBeAttached()
  }
  await page.getByRole('button', { name: 'Model Evaluation', exact: true }).click()
  await expect(page.locator('.skill-context')).toContainText('Customer Churn Prediction')
  await expect(page.locator('.skill-context')).toContainText('Object Detection using YOLO')
  await expect(page.getByRole('button', { name: 'XGBoost', exact: true })).toBeAttached()
  await expect(page.getByRole('button', { name: 'Ollama', exact: true })).toBeAttached()
  await expect(page.locator('#main-content')).not.toContainText(/\d+\s*%/)
  await page.getByRole('button', { name: 'CAD', exact: true }).click()
  await page.getByRole('link', { name: 'CAD in the internship experience' }).click()
  await expect(page).toHaveURL(/\/experience\/beyonders-studio$/)
  await page.goto('/skills')
  await page.screenshot({ path: 'test-results/skills-desktop.png', fullPage: true })
})

test('credential filters preserve completion types, ongoing training, and empty issuer categories', async ({ page }) => {
  await page.goto('/credentials')
  await expect(page.locator('.learning-record')).toHaveCount(25)
  await page.getByRole('navigation', { name: 'Credential issuer filters' }).getByRole('button', { name: /Infosys/ }).click()
  await expect(page.locator('.learning-record')).toHaveCount(12)
  await page.getByLabel('Credential type', { exact: true }).selectOption('Professional certification')
  await expect(page.locator('.learning-record')).toHaveCount(0)
  await page.getByRole('button', { name: 'Show all records', exact: true }).click()
  await page.getByLabel('Credential type', { exact: true }).selectOption('Ongoing training')
  await expect(page.locator('.learning-record')).toHaveCount(1)
  await page.getByRole('link', { name: /Data Science Certification Program/ }).click()
  await expect(page.locator('.learning-facts')).toContainText('Ongoing — not completed')
  await expect(page.locator('.learning-context-note')).toContainText('No final completion certificate')
  await page.getByRole('link', { name: 'All credentials', exact: true }).click()
  await page.getByLabel('Credential type', { exact: true }).selectOption('Learning badge')
  await expect(page.getByText('Individual badge records are still to come.', { exact: true })).toBeVisible()
  await page.getByRole('button', { name: 'Show all records', exact: true }).click()
  for (const issuer of ['Coursera', 'Other Training']) {
    await page.getByRole('navigation', { name: 'Credential issuer filters' }).getByRole('button', { name: new RegExp(issuer) }).click()
    await expect(page.getByText(`No ${issuer} records supplied yet.`, { exact: true })).toBeVisible()
  }
  await page.getByRole('button', { name: 'Show all records', exact: true }).click()
  await page.getByRole('searchbox', { name: 'Search credentials' }).fill('DAX')
  await expect(page.locator('.learning-record')).toHaveCount(1)
  await page.getByRole('link', { name: /Use DAX in Semantic Models/ }).click()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Use DAX in Semantic Models')
  await expect(page.locator('.learning-context-note')).toContainText('not presented as a paid professional certification')
})

test('every credential has a complete detail route without invented dates or evidence links', async ({ page }) => {
  test.setTimeout(120000)
  const reviewedMatches: { slug: string; originalFilename: string; sha256: string }[] = JSON.parse(readFileSync('scripts/certificate-matches.json', 'utf8'))
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => { if (response.status() >= 400) errors.push(response.url()) })
  expect(credentials.length).toBe(25)
  for (const credential of credentials) {
    await page.goto(`/credentials/${credential.slug}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(credential.title)
    await expect(page.locator('.learning-facts')).toContainText(credential.issuer)
    await expect(page.getByRole('heading', { name: 'Skills & topics covered', exact: true })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Credential verification', exact: true })).toBeVisible()
    await expect(page.locator('.learning-facts')).toContainText(credential.type === 'Ongoing training' ? 'Ongoing — not completed' : 'Not supplied')
    await expect(page.getByText('IMAGE NOT PROVIDED', { exact: true })).toBeAttached()
    await expect(page.getByRole('link', { name: /Verify with issuer/ })).toHaveCount(0)
    const document = credential.evidence.find(file => file.kind === 'pdf')
    const reviewed = reviewedMatches.find(item => item.slug === credential.slug)
    expect(Boolean(document && existsSync(`public${document.src}`))).toBe(Boolean(reviewed))
    if (document && existsSync(`public${document.src}`)) {
      const expectedBytes = readFileSync(`public${document.src}`)
      const digest = (bytes: Buffer) => createHash('sha256').update(bytes).digest('hex')
      expect(digest(expectedBytes)).toBe(reviewed!.sha256)
      expect(digest(readFileSync(`public/documents/certifications/${reviewed!.originalFilename}`))).toBe(reviewed!.sha256)
      const response = await page.request.get(document.src)
      expect(response.status()).toBe(200)
      expect(response.headers()['content-type']).toContain('application/pdf')
      expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-')
      expect(digest(await response.body())).toBe(digest(expectedBytes))
      await expect(page.getByText('DOCUMENT NOT PROVIDED', { exact: true })).toHaveCount(0)
      const open = page.getByRole('link', { name: /Open PDF/ })
      await expect(open).toHaveAttribute('href', document.src)
      await expect(open).toHaveAttribute('target', '_blank')
      await page.getByRole('button', { name: 'Preview PDF', exact: true }).click()
      await expect(page.locator('.learning-pdf-preview iframe')).toHaveAttribute('src', document.src)
      await expect(page.locator('.learning-pdf-preview iframe')).toBeVisible()
      await page.getByRole('button', { name: 'Hide PDF preview', exact: true }).click()
      const downloadEvent = page.waitForEvent('download')
      await page.getByRole('link', { name: 'Download PDF', exact: true }).click()
      const download = await downloadEvent
      expect(download.suggestedFilename()).toBe('certificate.pdf')
      const downloadPath = await download.path()
      expect(downloadPath).not.toBeNull()
      expect(digest(readFileSync(downloadPath!))).toBe(digest(expectedBytes))
      if (credential.slug === 'infosys-ai-first-software-engineering') {
        const popupEvent = page.waitForEvent('popup')
        const navigationEvent = page.context().waitForEvent('response', response => response.url().endsWith(document.src) && response.request().isNavigationRequest())
        await open.click()
        const popup = await popupEvent
        // Headless Chromium leaves native PDF viewer tabs at about:blank.
        // Verify the real navigation response instead of the viewer's internal URL.
        const navigation = await navigationEvent
        expect(navigation.status()).toBe(200)
        expect(navigation.headers()['content-type']).toContain('application/pdf')
        await popup.close()
      }
    } else {
      await expect(page.getByText('DOCUMENT NOT PROVIDED', { exact: true })).toBeAttached()
      await expect(page.locator('.evidence-viewer a')).toHaveCount(0)
    }
  }
  expect(errors).toEqual([])
  await page.goto('/credentials/oracle-generative-ai-professional-2025')
  await expect(page.locator('.learning-detail-header .credential-type')).toHaveText('Professional certification')
  await page.reload()
  await expect(page.locator('.learning-facts')).toContainText('Not supplied')
  await page.goto('/credentials/intellipaat-microsoft-sql')
  await expect(page.locator('.learning-facts')).toContainText('Intellipaat')
  await expect(page.locator('.learning-detail-header .credential-type')).toHaveText('Course completion certificate')
  await page.goto('/credentials/not-a-real-record')
  await expect(page.getByText('404 / UNMAPPED TERRITORY', { exact: true })).toBeVisible()
})

test('Microsoft Learn shows the reported snapshot and seven learning records accurately', async ({ page }) => {
  await page.goto('/achievements/microsoft-learn')
  await expect(page.locator('.learn-profile-metrics dd')).toHaveText(['26', '7', '7'])
  await expect(page.locator('.learn-profile')).toContainText('Owner-reported')
  await expect(page.locator('.learning-record')).toHaveCount(7)
  await expect(page.locator('.learning-header-copy')).toContainText('not paid professional certifications')
  await expect(page.locator('.learning-record .credential-type')).toHaveText(Array(7).fill('Microsoft Learn completion'))
  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.screenshot({ path: 'test-results/microsoft-learn-desktop.png', fullPage: true })
})

test('achievement sections preserve prizes, participation, roles, dates, and related work', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/achievements')
  await expect(page.locator('.learning-record')).toHaveCount(17)
  const nav = page.getByRole('navigation', { name: 'Achievement sections' })
  await nav.getByRole('link', { name: 'Robotics', exact: true }).click()
  await expect(page).toHaveURL(/\/achievements\/robotics$/)
  await expect(page.locator('.learning-record')).toHaveCount(14)
  await page.getByRole('searchbox', { name: 'Search achievement records' }).fill('Mangaluru')
  await expect(page.locator('.learning-record')).toHaveCount(1)
  await page.getByRole('link', { name: /Robo-Soccer — Mangaluru/ }).click()
  await expect(page.locator('.learning-facts')).toContainText('Participation')
  await expect(page.locator('.learning-facts')).toContainText('Not supplied')
  await page.goto('/achievements/robo-soccer-first-prize')
  await expect(page.locator('.learning-facts')).toContainText('First prize — owner-reported')
  await expect(page.locator('.learning-facts')).toContainText('Atria Institute of Technology')
  await page.goto('/achievements/vigyanrang-2-robo-soccer')
  await expect(page.locator('time')).toHaveAttribute('datetime', '2026-04-24')
  await expect(page.locator('time')).toHaveText('April 24, 2026')
  await page.goto('/achievements/ieee-student-membership')
  await expect(page.locator('.milestone-detail-story')).toContainText('Current active status is not asserted')
  await page.goto('/achievements/edith-1')
  await expect(page.locator('.milestone-detail-story')).toContainText('180+ students is owner-reported')
  await page.goto('/achievements/hackathons')
  await expect(page.locator('.learning-record')).toHaveCount(1)
  await page.getByRole('link', { name: /Paytm AI Hackathon/ }).click()
  await expect(page.locator('.milestone-detail-story')).toContainText('No prize is claimed')
  await page.goto('/achievements/mini-drone')
  await page.getByRole('link', { name: 'Explore Mini Drone Development', exact: true }).click()
  await expect(page).toHaveURL(/\/projects\/mini-drone$/)
  await page.goto('/achievements/leadership')
  await expect(page.locator('.learning-record')).toHaveCount(5)
})

test('all achievement details, mobile layouts, and keyboard navigation remain usable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const item of milestones) {
    await page.goto(`/achievements/${item.slug}`)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(item.title)
    await expect(page.getByRole('heading', { name: 'The record in context', exact: true })).toBeVisible()
    await expect(page.getByText('IMAGE NOT PROVIDED', { exact: true })).toBeAttached()
    await expect(page.locator('.evidence-viewer a')).toHaveCount(0)
  }
  await page.setViewportSize({ width: 390, height: 844 })
  for (const path of ['/skills', '/credentials', '/achievements', '/achievements/robotics', '/achievements/hackathons', '/achievements/microsoft-learn', '/credentials/oracle-generative-ai-professional-2025', '/achievements/vigyanrang-2-robo-soccer']) {
    await page.goto(path)
    for (const width of [320, 390, 760, 1024]) {
      await page.setViewportSize({ width, height: 900 })
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} overflow at ${width}px`).toBe(true)
    }
  }
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/credentials')
  await page.screenshot({ path: 'test-results/credentials-mobile.png', fullPage: true })
  const link = page.getByRole('link', { name: /Infosys AI-first Software Engineering/ })
  await link.focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/credentials\/infosys-ai-first-software-engineering$/)
  await expect(page.locator('#main-content')).toBeFocused()
  await page.screenshot({ path: 'test-results/credential-mobile-detail.png', fullPage: true })
  await page.goto('/achievements/not-a-real-record')
  await expect(page.getByText('404 / UNMAPPED TERRITORY', { exact: true })).toBeVisible()
})

test('credential and achievement evidence supports real viewing controls without fabricated public files', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const image = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIHWP4z8DwHwAFgAI/ScLbtAAAAABJRU5ErkJggg==', 'base64')
  const content = 'BT /F1 12 Tf 20 60 Td (AUTOMATED TEST ONLY - NOT A CREDENTIAL) Tj ET'
  const objects = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>', '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 400 100] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', `<< /Length ${content.length} >>\nstream\n${content}\nendstream`]
  let pdf = '%PDF-1.4\n'
  const offsets: number[] = []
  objects.forEach((object, index) => { offsets.push(Buffer.byteLength(pdf)); pdf += `${index + 1} 0 obj\n${object}\nendobj\n` })
  const xref = Buffer.byteLength(pdf)
  pdf += `xref\n0 6\n0000000000 65535 f \n${offsets.map(offset => `${String(offset).padStart(10, '0')} 00000 n `).join('\n')}\ntrailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`
  await page.route('**/__learning_test__/*.png', route => route.fulfill({ contentType: 'image/png', body: image }))
  await page.route('**/__learning_test__/record.pdf', route => route.fulfill({ contentType: 'application/pdf', body: pdf }))
  await page.goto('/credentials')
  await page.evaluate(async () => {
    const modulePath = '/tests/fixtures/learning-evidence-harness.tsx'
    const { mountLearningEvidenceFixture } = await import(modulePath)
    mountLearningEvidenceFixture()
  })
  const harness = page.getByRole('region', { name: 'Automated learning evidence test' })
  await harness.scrollIntoViewIfNeeded()
  await harness.getByRole('button', { name: 'Show Synthetic credential image two', exact: true }).click()
  await expect(harness.getByRole('status')).toHaveText('Image 2 of 2')
  await harness.getByRole('button', { name: 'Enlarge Synthetic credential image two', exact: true }).click()
  await expect(page.getByRole('dialog', { name: 'Expanded credential image' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await harness.getByRole('button', { name: 'Preview PDF', exact: true }).click()
  await expect(harness.getByTitle('Automated evidence fixture only PDF preview')).toBeVisible()
  await harness.getByRole('button', { name: 'Hide PDF preview', exact: true }).click()
  await expect(harness.locator('iframe')).toHaveCount(0)
  await expect(harness.getByRole('link', { name: /Open PDF/ })).toHaveAttribute('target', '_blank')
  const downloadEvent = page.waitForEvent('download')
  await harness.getByRole('link', { name: 'Download PDF', exact: true }).click()
  expect((await downloadEvent).suggestedFilename()).toBe('record.pdf')
})
