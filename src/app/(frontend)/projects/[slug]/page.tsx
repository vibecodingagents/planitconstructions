import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { GalleryGrid } from '@/components/GalleryGrid'
import { LeadFormSection } from '@/components/LeadFormSection'
import { Media } from '@/components/Media'
import { categoryLabel } from '@/components/ProjectCard'
import { RichText } from '@/components/RichText'
import { getProjectBySlug, getPublishedSlugs, isDraft } from '@/lib/payload'
import type { Media as MediaDoc, Service } from '@/payload-types'
import { asDoc, asDocs } from '@/utilities/doc'
import { lexicalToPlainText } from '@/utilities/lexical'
import { buildMetadata } from '@/utilities/metadata'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const projects = await getPublishedSlugs('projects')
  return projects.filter((p) => p.slug).map((p) => ({ slug: p.slug as string }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = await getProjectBySlug(slug, await isDraft())
  if (!project) return {}
  return buildMetadata({
    seo: project.seo,
    fallbackTitle: project.title,
    fallbackDescription: lexicalToPlainText(project.description).slice(0, 160) || null,
    fallbackImage: project.coverImage,
    path: `/projects/${slug}`,
  })
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = await getProjectBySlug(slug, await isDraft())
  if (!project) notFound()

  const gallery = (project.gallery ?? []).map((item) => asDoc<MediaDoc>(item.image)).filter((m): m is MediaDoc => m !== null)
  const services = asDocs<Service>(project.services)
  const facts = [
    { label: 'Status', value: project.status === 'ongoing' ? 'Ongoing' : 'Completed' },
    { label: 'Type', value: categoryLabel(project.category) },
    { label: 'Location', value: project.location },
    { label: 'Built-up area', value: project.areaSqft ? `${project.areaSqft.toLocaleString('en-IN')} sq ft` : null },
    { label: 'Year', value: project.year ? String(project.year) : null },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact.value))

  return (
    <article>
      <header className="container-site pt-10 sm:pt-16">
        <Breadcrumbs items={[{ label: 'Projects', href: '/projects' }, { label: project.title, href: `/projects/${slug}` }]} />
        <h1 className="heading-xl mt-8 max-w-4xl">{project.title}</h1>
      </header>

      <div className="container-site mt-10">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand-dark sm:aspect-[16/9]">
          <Media media={project.coverImage} size="hero" fill priority sizes="(min-width: 1280px) 1216px, 100vw" />
        </div>
      </div>

      <div className="section container-site grid gap-12 lg:grid-cols-[1fr_2fr]">
        <aside>
          <dl className="divide-y divide-line border-y border-line">
            {facts.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-4 py-4">
                <dt className="text-ink-muted">{fact.label}</dt>
                <dd className="text-right font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
          {services.length > 0 && (
            <div className="mt-8">
              <p className="eyebrow mb-3">Services</p>
              <ul className="flex flex-wrap gap-2">
                {services.map((service) => (
                  <li key={service.id}>
                    <Link href={`/services/${service.slug}`} className="inline-block rounded-full border border-line bg-white px-4 py-2 text-sm hover:border-brand hover:text-brand">
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
        <RichText data={project.description} />
      </div>

      {gallery.length > 0 && (
        <section className="container-site pb-20">
          <h2 className="heading-lg mb-10">Gallery</h2>
          <GalleryGrid images={gallery} layout="masonry" />
        </section>
      )}

      <section id="request-a-call" className="section scroll-mt-20 bg-brand text-white">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <h2 className="heading-lg text-white">Planning a home like this?</h2>
          <div className="rounded-3xl bg-white/10 p-5 sm:p-8"><LeadFormSection tone="dark" /></div>
        </div>
      </section>
    </article>
  )
}
