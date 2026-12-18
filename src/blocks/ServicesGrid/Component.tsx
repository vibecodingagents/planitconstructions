import { ServiceCard } from '@/components/ServiceCard'
import { getServices } from '@/lib/payload'
import type { Service, ServicesGridBlock as Props } from '@/payload-types'
import { asDocs } from '@/utilities/doc'
import { SectionHeading } from '../SectionHeading'

export async function ServicesGridBlock({ heading, services }: Props) {
  const chosen = asDocs<Service>(services).filter((service) => service._status === 'published')
  const items = chosen.length ? chosen : await getServices()
  if (!items.length) return null

  return (
    <section className="section bg-sand-dark/60">
      <div className="container-site">
        <SectionHeading heading={heading} eyebrow="What we do" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((service) => (
            <li key={service.id} className="reveal"><ServiceCard service={service} /></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
