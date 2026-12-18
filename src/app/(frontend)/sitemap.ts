import type { MetadataRoute } from 'next'

import { LISTING_SLUGS } from '@/lib/listing'
import { getPublishedSlugs } from '@/lib/payload'
import { absoluteURL } from '@/utilities/url'

const listingPaths = ['/', '/services', '/projects', '/projects/ongoing', '/careers', '/faqs', '/contact']
const reserved = new Set<string>([...LISTING_SLUGS, 'home'])

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [pages, services, projects] = await Promise.all([
    getPublishedSlugs('pages'),
    getPublishedSlugs('services'),
    getPublishedSlugs('projects'),
  ])

  const entry = (path: string, updatedAt?: string): MetadataRoute.Sitemap[number] => ({
    url: absoluteURL(path),
    lastModified: updatedAt ? new Date(updatedAt) : undefined,
  })

  return [
    ...listingPaths.map((path) => entry(path)),
    ...pages.filter((p) => p.slug && !reserved.has(p.slug)).map((p) => entry(`/${p.slug}`, p.updatedAt)),
    ...services.map((s) => entry(`/services/${s.slug}`, s.updatedAt)),
    ...projects.map((p) => entry(`/projects/${p.slug}`, p.updatedAt)),
  ]
}
