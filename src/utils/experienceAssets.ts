const assets = import.meta.glob('/public/{images,documents}/experience/**/*.{jpg,jpeg,png,webp,avif,pdf}', { eager: true, query: '?url', import: 'default' })

export function getExperienceAssetUrl(src: string): string | undefined {
  return Object.hasOwn(assets, `/public${src}`) ? src : undefined
}
