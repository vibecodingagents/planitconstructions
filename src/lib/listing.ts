import type { Metadata } from 'next'

import { buildMetadata } from '@/utilities/metadata'
import { getPageBySlug, isDraft } from './payload'

/**
 * Listing routes (/services, /projects, /projects/ongoing ← "ongoing", /careers, /faqs, /contact) take their heading,
 * intro, extra sections and SEO from the Page with the same slug, when one exists.
 */
export const LISTING_SLUGS = ['services', 'projects', 'ongoing', 'careers', 'faqs', 'contact'] as const
export type ListingSlug = (typeof LISTING_SLUGS)[number]

export const getListingPage = async (slug: ListingSlug) => getPageBySlug(slug, await isDraft())

export const listingMetadata = async (slug: ListingSlug, fallbackTitle: string, path = `/${slug}`): Promise<Metadata> => {
  const page = await getListingPage(slug)
  return buildMetadata({ seo: page?.seo, fallbackTitle: page?.title ?? fallbackTitle, fallbackDescription: page?.intro, path })
}
