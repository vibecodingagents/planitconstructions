import type { Metadata } from 'next'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { PageHeader } from '@/components/PageHeader'
import { parseCategory, parseStatus, ProjectsListing } from '@/components/ProjectsListing'
import { getListingPage, listingMetadata } from '@/lib/listing'

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export const generateMetadata = (): Promise<Metadata> => listingMetadata('projects', 'Projects')

export default async function ProjectsPage({ searchParams }: Props) {
  const [page, query] = await Promise.all([getListingPage('projects'), searchParams])
  const title = page?.title ?? 'Projects'

  return (
    <>
      <PageHeader title={title} intro={page?.intro} crumbs={[{ label: title, href: '/projects' }]} />
      <ProjectsListing status={parseStatus(query.status)} category={parseCategory(query.category)} />
      <RenderBlocks blocks={page?.layout} />
    </>
  )
}
