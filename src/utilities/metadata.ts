import type { Metadata } from 'next'

import { getSiteSettings } from '@/lib/payload'
import type { Media } from '@/payload-types'
import { asDoc } from './doc'
import { absoluteURL } from './url'

type SeoInput = {
  title?: string | null
  description?: string | null
  image?: number | Media | null
}

type Args = {
  /** The document's `seo` group, if it has one. */
  seo?: SeoInput | null
  /** Used when the doc has no SEO title (e.g. the doc's own title). */
  fallbackTitle?: string
  fallbackDescription?: string | null
  fallbackImage?: number | Media | null
  path: string
}

const imageURL = (media: Media | null): string | undefined =>
  media ? absoluteURL(media.sizes?.hero?.url ?? media.url ?? '') : undefined

/** Builds page metadata from a doc's SEO fields, falling back to SiteSettings.defaultSeo. */
export async function buildMetadata({ seo, fallbackTitle, fallbackDescription, fallbackImage, path }: Args): Promise<Metadata> {
  const settings = await getSiteSettings()
  const defaults = settings.defaultSeo ?? {}
  const siteName = settings.siteName

  const title =
    seo?.title ||
    (fallbackTitle ? `${fallbackTitle} | ${siteName}` : defaults.title || siteName)
  const description = seo?.description || fallbackDescription || defaults.description || undefined
  const image = imageURL(asDoc(seo?.image) ?? asDoc(fallbackImage) ?? asDoc(defaults.ogImage))
  const url = absoluteURL(path)

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName,
      title,
      description,
      url,
      locale: 'en_IN',
      images: image ? [{ url: image }] : undefined,
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title, description, images: image ? [image] : undefined },
  }
}
