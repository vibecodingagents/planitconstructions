import type { Metadata } from 'next'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { PageHeader } from '@/components/PageHeader'
import { ServiceCard } from '@/components/ServiceCard'
import { getListingPage, listingMetadata } from '@/lib/listing'
import { getServices } from '@/lib/payload'

export const generateMetadata = (): Promise<Metadata> => listingMetadata('services', 'Services')

export default async function ServicesPage() {
  const [page, services] = await Promise.all([getListingPage('services'), getServices()])
  const title = page?.title ?? 'Services'

  return (
    <>
      <PageHeader title={title} intro={page?.intro} crumbs={[{ label: title, href: '/services' }]} />
      <section className="container-site pb-20">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li key={service.id}><ServiceCard service={service} /></li>
          ))}
        </ul>
      </section>
      <RenderBlocks blocks={page?.layout} />
    </>
  )
}
