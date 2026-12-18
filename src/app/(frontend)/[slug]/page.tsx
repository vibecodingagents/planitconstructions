import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { PageHeader } from '@/components/PageHeader'
import { LISTING_SLUGS } from '@/lib/listing'
import { getPageBySlug, getPublishedSlugs, isDraft } from '@/lib/payload'
import { buildMetadata } from '@/utilities/metadata'

type Props = { params: Promise<{ slug: string }> }

const reserved = new Set<string>([...LISTING_SLUGS, 'home'])

export async function generateStaticParams() {
  const pages = await getPublishedSlugs('pages')
  return pages.filter((page) => page.slug && !reserved.has(page.slug)).map((page) => ({ slug: page.slug as string }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = await getPageBySlug(slug, await isDraft())
  if (!page) return {}
  return buildMetadata({ seo: page.seo, fallbackTitle: page.title, fallbackDescription: page.intro, path: `/${slug}` })
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (reserved.has(slug)) notFound()
  const page = await getPageBySlug(slug, await isDraft())
  if (!page) notFound()

  return (
    <>
      <PageHeader title={page.title} intro={page.intro} crumbs={[{ label: page.title, href: `/${slug}` }]} />
      <RenderBlocks blocks={page.layout} />
    </>
  )
}
