import type { Metadata } from 'next'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { PageHeader } from '@/components/PageHeader'
import { parseCategory, ProjectsListing } from '@/components/ProjectsListing'
import { getListingPage, listingMetadata } from '@/lib/listing'

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

export const generateMetadata = (): Promise<Metadata> =>
  listingMetadata('ongoing', 'Ongoing projects', '/projects/ongoing')

export default async function OngoingProjectsPage({ searchParams }: Props) {
  const [page, projectsPage, query] = await Promise.all([getListingPage('ongoing'), getListingPage('projects'), searchParams])
  const title = page?.title ?? 'Ongoing projects'

  return (
    <>
      <PageHeader
        title={title}
        intro={page?.intro}
        crumbs={[{ label: projectsPage?.title ?? 'Projects', href: '/projects' }, { label: title, href: '/projects/ongoing' }]}
      />
      <ProjectsListing status="ongoing" category={parseCategory(query.category)} />
      <RenderBlocks blocks={page?.layout} />
    </>
  )
}
