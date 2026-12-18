import { Media } from '@/components/Media'
import type { MissionBlock as Props } from '@/payload-types'

export function MissionBlock({ heading, text, image }: Props) {
  return (
    <section className="bg-ink text-white">
      <div className="section container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        {image && (
          <div className="reveal relative aspect-[4/3] overflow-hidden rounded-3xl lg:order-2">
            <Media media={image} size="card" fill sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        )}
        <div className="reveal">
          <p className="eyebrow mb-3 text-accent">Our mission</p>
          <h2 className="heading-lg text-white">{heading}</h2>
          <p className="mt-6 whitespace-pre-line text-lg leading-relaxed text-white/75">{text}</p>
        </div>
      </div>
    </section>
  )
}
