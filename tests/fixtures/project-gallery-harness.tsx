// Browser-only test fixture, with no project media written to public/.
import { createRoot } from 'react-dom/client'
import { ProjectGallery } from '../../src/components/ProjectGallery'

export function mountProjectGalleryFixture() {
  const container = document.createElement('section')
  container.setAttribute('aria-label', 'Automated project gallery test')
  document.body.append(container)
  createRoot(container).render(<ProjectGallery missingDescription="Synthetic gallery test only." media={[
    { src: '/__gallery_test__/one.png', alt: 'Synthetic project image one', caption: 'Automated fixture one, not portfolio evidence.' },
    { src: '/__gallery_test__/two.png', alt: 'Synthetic project image two', caption: 'Automated fixture two, not portfolio evidence.' },
    { src: '/__gallery_test__/broken.png', alt: 'Synthetic broken image', caption: 'Automated image-failure fixture.' },
  ]} />)
}
