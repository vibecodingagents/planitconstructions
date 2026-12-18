import Link from 'next/link'

import type { Service } from '@/payload-types'
import { Icon } from './Icon'
import { Media } from './Media'

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white transition-shadow hover:shadow-lg">
      <div className="relative aspect-[16/10] overflow-hidden bg-sand-dark">
        <Media media={service.heroImage} size="card" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        {service.icon && typeof service.icon === 'object' && (
          <Media media={service.icon} size="thumbnail" sizes="48px" className="mb-4 size-12 rounded-full object-cover" />
        )}
        <h3 className="text-2xl">{service.title}</h3>
        <p className="mt-2 flex-1 text-ink-soft">{service.shortDescription}</p>
        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
          Explore {service.title.toLowerCase()} <Icon name="arrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  )
}
