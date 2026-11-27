// Isolated browser-test fixture; no résumé is added to public/.
import { createRoot } from 'react-dom/client'
import { ResumeAction } from '../../src/components/ResumeAction'

export function mountResumeFixture() {
  const container = document.createElement('section')
  container.setAttribute('aria-label', 'Automated resume download test')
  document.body.append(container)
  createRoot(container).render(<ResumeAction assetUrl="/__qa__/resume.pdf" />)
}
