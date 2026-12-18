import { CMSLink } from '@/components/CMSLink'
import { Icon } from '@/components/Icon'
import { Media } from '@/components/Media'
import type { AboutTeaserBlock as Props } from '@/payload-types'

export function AboutTeaserBlock({ heading, text, image, link }: Props) {
  return (
    <section className="section container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
      <div className="reveal">
        <p className="eyebrow mb-3">About us</p>
        <h2 className="heading-lg">{heading}</h2>
        <p className="mt-6 whitespace-pre-line text-lg leading-relaxed text-ink-soft">{text}</p>
        {link?.label && (
          <CMSLink href={link.url} className="mt-8 inline-flex items-center gap-2 font-semibold text-brand">
            {link.label} <Icon name="arrowRight" size={18} />
          </CMSLink>
        )}
      </div>
      {image && (
        <div className="reveal relative aspect-[4/5] overflow-hidden rounded-3xl bg-sand-dark">
          <Media media={image} size="card" fill sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
      )}
    </section>
  )
}
