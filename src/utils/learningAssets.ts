import type { EvidenceFile } from '../types/learning'

const assets = import.meta.glob('/public/{images,documents}/{certifications,achievements}/**/*.{jpg,jpeg,png,webp,avif,pdf}', { eager: true, query: '?url', import: 'default' })

export function availableEvidence(files: EvidenceFile[]) {
  return files.filter(file => Object.hasOwn(assets, `/public${file.src}`))
}
