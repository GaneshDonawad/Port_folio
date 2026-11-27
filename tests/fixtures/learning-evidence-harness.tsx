// Test-only browser harness. Never imported by the portfolio.
import { createRoot } from 'react-dom/client'
import { EvidenceViewer } from '../../src/components/EvidenceViewer'
import type { EvidenceFile } from '../../src/types/learning'

export function mountLearningEvidenceFixture() {
  const container = document.createElement('section')
  container.setAttribute('aria-label', 'Automated learning evidence test')
  document.body.append(container)
  const evidence: EvidenceFile[] = [
    { src: '/__learning_test__/one.png', kind: 'image', label: 'Synthetic credential image one' },
    { src: '/__learning_test__/two.png', kind: 'image', label: 'Synthetic credential image two' },
    { src: '/__learning_test__/record.pdf', kind: 'pdf', label: 'Automated evidence fixture only' },
  ]
  createRoot(container).render(<EvidenceViewer context="credential" files={evidence} availableFiles={evidence} imageDescription="Synthetic test media only, not portfolio evidence." />)
}
