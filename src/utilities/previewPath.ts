const prefixes = {
  pages: '',
  services: '/services',
  projects: '/projects',
} as const

export type PreviewableCollection = keyof typeof prefixes

/** Path a document is served at, e.g. ('services', 'interiors') → /services/interiors. */
export const docPath = (collection: PreviewableCollection, slug: string): string =>
  collection === 'pages' && slug === 'home' ? '/' : `${prefixes[collection]}/${slug}`

/** URL of the draft-mode entry route used by Payload's preview and live preview. */
export const previewPath = (collection: PreviewableCollection, slug?: string | null): string | null => {
  if (!slug) return null
  const params = new URLSearchParams({
    path: docPath(collection, encodeURIComponent(slug)),
    previewSecret: process.env.PREVIEW_SECRET ?? '',
  })
  return `/next/preview?${params.toString()}`
}
