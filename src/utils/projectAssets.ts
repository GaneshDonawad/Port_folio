import type { ProjectMedia } from '../types/project'

const assets = import.meta.glob('/public/images/projects/**/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' })

export function suppliedProjectMedia(media: ProjectMedia[]) {
  return media.filter(item => Object.hasOwn(assets, `/public${item.src}`))
}
