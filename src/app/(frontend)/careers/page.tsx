import type { Metadata } from 'next'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { PageHeader } from '@/components/PageHeader'
import { RichText } from '@/components/RichText'
import { getListingPage, listingMetadata } from '@/lib/listing'
import { getOpenJobs, getSiteSettings } from '@/lib/payload'

export const generateMetadata = (): Promise<Metadata> => listingMetadata('careers', 'Careers')

export default async function CareersPage() {
  const [page, jobs, settings] = await Promise.all([getListingPage('careers'), getOpenJobs(), getSiteSettings()])
  const title = page?.title ?? 'Careers'

  return (
    <>
      <PageHeader title={title} intro={page?.intro} crumbs={[{ label: title, href: '/careers' }]} />
      <section className="container-site pb-20">
        {jobs.length === 0 ? (
          <p className="rounded-2xl bg-white p-10 text-center text-ink-soft">
            There are no open positions right now.
            {settings.email && <> You can still send your CV to <a href={`mailto:${settings.email}`} className="font-semibold text-brand">{settings.email}</a>.</>}
          </p>
        ) : (
          <ul className="space-y-4">
            {jobs.map((job) => (
              <li key={job.id}>
                <details className="group rounded-2xl bg-white p-6 sm:p-8">
                  <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4">
                    <span>
                      <span className="block font-serif text-2xl">{job.title}</span>
                      <span className="mt-1 block text-sm text-ink-muted">
                        {[job.location, job.type === 'contract' ? 'Contract' : 'Full-time'].filter(Boolean).join(' · ')}
                      </span>
                    </span>
                    <span className="text-sm font-semibold text-brand group-open:hidden">View details</span>
                  </summary>
                  <RichText data={job.description} className="prose-base mt-6" />
                  {settings.email && (
                    <a href={`mailto:${settings.email}?subject=${encodeURIComponent(`Application: ${job.title}`)}`} className="btn-primary mt-6">
                      Apply by email
                    </a>
                  )}
                </details>
              </li>
            ))}
          </ul>
        )}
      </section>
      <RenderBlocks blocks={page?.layout} />
    </>
  )
}
