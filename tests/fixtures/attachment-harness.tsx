// Imported only by Playwright in its browser. Never referenced by the application.
import { createRoot } from 'react-dom/client'
import { ExperienceAttachment } from '../../src/components/ExperienceAttachment'

export function mountAttachmentFixture() {
  const container = document.createElement('section')
  container.setAttribute('aria-label', 'Automated attachment test fixtures')
  document.body.append(container)
  createRoot(container).render(<>
    <ExperienceAttachment attachment={{ kind: 'image', label: 'Automated test photograph', alt: 'Synthetic attachment test image', src: '/__test__/image.png', description: 'Automated test fixture only.' }} assetUrl="/__test__/image.png" />
    <ExperienceAttachment attachment={{ kind: 'image', label: 'Automated broken-image test', src: '/__test__/broken.png', description: 'Automated test fixture only.' }} assetUrl="/__test__/broken.png" />
    <ExperienceAttachment attachment={{ kind: 'pdf', label: 'Internship offer letter', src: '/__test__/offer-letter.pdf', description: 'Automated test fixture only.' }} assetUrl="/__test__/offer-letter.pdf" />
  </>)
}
