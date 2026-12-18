import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Breadcrumbs } from '@/components/Breadcrumbs'
import { GalleryGrid } from '@/components/GalleryGrid'
import { LeadFormSection } from '@/components/LeadFormSection'
import { Media } from '@/components/Media'
import { ProjectCard } from '@/components/ProjectCard'
import { RichText } from '@/components/RichText'
import { getProjects, getPublishedSlugs, getServiceBySlug, isDraft } from '@/lib/payload'
import type { Faq, Media as MediaDoc } from '@/payload-types'
import { asDoc, asDocs } from '@/utilities/doc'
import { buildMetadata } from '@/utilities/metadata'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const services = await getPublishedSlugs('services')
  return services.filter((s) => s.slug).map((s) => ({ slug: s.slug as string }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = await getServiceBySlug(slug, await isDraft())
  if (!service) return {}
  return buildMetadata({
    seo: service.seo,
    fallbackTitle: service.title,
    fallbackDescription: service.shortDescription,
    fallbackImage: service.heroImage,
    path: `/services/${slug}`,
  })
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const service = await getServiceBySlug(slug, await isDraft())
  if (!service) notFound()

  const projects = (await getProjects({ service: service.id })).slice(0, 3)
  const gallery = (service.gallery ?? []).map((item) => asDoc<MediaDoc>(item.image)).filter((m): m is MediaDoc => m !== null)
  const faqs = asDocs<Faq>(service.faqs)

  return (
    <article>
      <header className="container-site pt-10 sm:pt-16">
        <Breadcrumbs items={[{ label: 'Services', href: '/services' }, { label: service.title, href: `/services/${slug}` }]} />
        <div className="mt-8 grid items-end gap-8 lg:grid-cols-2">
          <h1 className="heading-xl">{service.title}</h1>
          <p className="text-lg text-ink-soft">{service.shortDescription}</p>
        </div>
      </header>
      {service.heroImage && (
        <div className="container-site mt-10">
          <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-sand-dark">
            <Media media={service.heroImage} size="hero" fill priority sizes="(min-width: 1280px) 1216px, 100vw" />
          </div>
        </div>
      )}
      <div className="section container-site">
        <RichText data={service.content} className="mx-auto max-w-3xl" />
      </div>

      {gallery.length > 0 && (
        <section className="container-site pb-20">
          <h2 className="heading-lg mb-10">Gallery</h2>
          <GalleryGrid images={gallery} />
        </section>
      )}

      {projects.length > 0 && (
        <section className="section bg-sand-dark/60">
          <div className="container-site">
            <h2 className="heading-lg mb-10">{service.title} projects</h2>
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => <li key={project.id}><ProjectCard project={project} /></li>)}
            </ul>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="section container-site">
          <h2 className="heading-lg mb-8">Questions about {service.title.toLowerCase()}</h2>
          <div className="max-w-3xl divide-y divide-line border-y border-line">
            {faqs.map((faq) => (
              <details key={faq.id} className="group py-5">
                <summary className="cursor-pointer list-none font-serif text-xl marker:hidden">{faq.question}</summary>
                <RichText data={faq.answer} className="prose-base mt-3" />
              </details>
            ))}
          </div>
        </section>
      )}

      <section id="request-a-call" className="section scroll-mt-20 bg-brand text-white">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <h2 className="heading-lg text-white">Talk to us about {service.title.toLowerCase()}</h2>
          <div className="rounded-3xl bg-white/10 p-5 sm:p-8"><LeadFormSection tone="dark" defaultServiceId={service.id} /></div>
        </div>
      </section>
    </article>
  )
}
