import 'server-only'

import configPromise from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload, type Where } from 'payload'
import { cache } from 'react'

import type { Project } from '@/payload-types'

export const getPayloadClient = () => getPayload({ config: configPromise })

/** Draft mode is on only for logged-in editors using preview / live preview. */
export const isDraft = async (): Promise<boolean> => (await draftMode()).isEnabled

const published = (draft: boolean): Where => (draft ? {} : { _status: { equals: 'published' } })

export const getSiteSettings = cache(async () =>
  (await getPayloadClient()).findGlobal({ slug: 'site-settings', depth: 1 }),
)

export const getHeader = cache(async () =>
  (await getPayloadClient()).findGlobal({ slug: 'header', depth: 0 }),
)

export const getFooter = cache(async () =>
  (await getPayloadClient()).findGlobal({ slug: 'footer', depth: 0 }),
)

export const getHomePage = cache(async () =>
  (await getPayloadClient()).findGlobal({ slug: 'home-page', depth: 2 }),
)

export const getPageBySlug = cache(async (slug: string, draft: boolean) => {
  const { docs } = await (await getPayloadClient()).find({
    collection: 'pages',
    draft,
    depth: 2,
    limit: 1,
    pagination: false,
    where: { and: [{ slug: { equals: slug } }, published(draft)] },
  })
  return docs[0] ?? null
})

export const getServices = cache(async () => {
  const { docs } = await (await getPayloadClient()).find({
    collection: 'services',
    depth: 1,
    limit: 100,
    pagination: false,
    sort: 'order',
    where: published(false),
  })
  return docs
})

export const getServiceBySlug = cache(async (slug: string, draft: boolean) => {
  const { docs } = await (await getPayloadClient()).find({
    collection: 'services',
    draft,
    depth: 2,
    limit: 1,
    pagination: false,
    where: { and: [{ slug: { equals: slug } }, published(draft)] },
  })
  return docs[0] ?? null
})

type ProjectFilters = {
  status?: Project['status']
  category?: Project['category']
  featured?: boolean
  service?: number
}

export const getProjects = cache(async ({ status, category, featured, service }: ProjectFilters = {}) => {
  const where: Where[] = [published(false)]
  if (status) where.push({ status: { equals: status } })
  if (category) where.push({ category: { equals: category } })
  if (featured) where.push({ featured: { equals: true } })
  if (service) where.push({ services: { contains: service } })

  const { docs } = await (await getPayloadClient()).find({
    collection: 'projects',
    depth: 1,
    limit: 200,
    pagination: false,
    sort: '-year',
    where: { and: where },
  })
  return docs
})

export const getProjectBySlug = cache(async (slug: string, draft: boolean) => {
  const { docs } = await (await getPayloadClient()).find({
    collection: 'projects',
    draft,
    depth: 2,
    limit: 1,
    pagination: false,
    where: { and: [{ slug: { equals: slug } }, published(draft)] },
  })
  return docs[0] ?? null
})

export const getFeaturedTestimonials = cache(async () => {
  const { docs } = await (await getPayloadClient()).find({
    collection: 'testimonials',
    depth: 1,
    limit: 12,
    pagination: false,
    where: { featured: { equals: true } },
  })
  return docs
})

export const getFAQs = cache(async () => {
  const { docs } = await (await getPayloadClient()).find({
    collection: 'faqs',
    depth: 0,
    limit: 200,
    pagination: false,
    sort: 'order',
  })
  return docs
})

export const getOpenJobs = cache(async () => {
  const { docs } = await (await getPayloadClient()).find({
    collection: 'jobs',
    depth: 0,
    limit: 50,
    pagination: false,
    where: { isOpen: { equals: true } },
  })
  return docs
})

/** Slugs of every published document, for generateStaticParams and the sitemap. */
export const getPublishedSlugs = async (collection: 'pages' | 'services' | 'projects') => {
  const { docs } = await (await getPayloadClient()).find({
    collection,
    depth: 0,
    limit: 1000,
    pagination: false,
    select: { slug: true, updatedAt: true },
    where: published(false),
  })
  return docs
}
