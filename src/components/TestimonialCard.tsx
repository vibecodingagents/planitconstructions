import type { Testimonial } from '@/payload-types'
import { Icon } from './Icon'
import { Media } from './Media'
import { YouTubeFacade } from './YouTubeFacade'

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const rating = Math.min(5, Math.max(0, testimonial.rating ?? 0))
  return (
    <figure className="flex h-full flex-col rounded-2xl bg-white p-6 sm:p-8">
      {testimonial.youtubeUrl && (
        <div className="mb-6">
          <YouTubeFacade url={testimonial.youtubeUrl} title={`${testimonial.name} on building with Planit`} />
        </div>
      )}
      {rating > 0 && (
        <div className="mb-4 flex gap-0.5 text-accent" aria-label={`${rating} out of 5 stars`} role="img">
          {Array.from({ length: rating }, (_, i) => <Icon key={i} name="star" size={16} />)}
        </div>
      )}
      <blockquote className="flex-1 font-serif text-xl leading-relaxed text-ink">“{testimonial.quote}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        {testimonial.photo && typeof testimonial.photo === 'object' && (
          <Media media={testimonial.photo} size="thumbnail" sizes="48px" className="size-12 rounded-full" />
        )}
        <span>
          <span className="block font-semibold">{testimonial.name}</span>
          {testimonial.role && <span className="block text-sm text-ink-muted">{testimonial.role}</span>}
        </span>
      </figcaption>
    </figure>
  )
}
