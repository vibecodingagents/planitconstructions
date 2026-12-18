import { Carousel } from '@/components/Carousel'
import { Icon } from '@/components/Icon'
import { TestimonialCard } from '@/components/TestimonialCard'
import { getFeaturedTestimonials } from '@/lib/payload'
import type { Testimonial, TestimonialsBlock as Props } from '@/payload-types'
import { asDocs } from '@/utilities/doc'
import { SectionHeading } from '../SectionHeading'

export async function TestimonialsBlock({ heading, source, items, youtubePlaylistUrl }: Props) {
  const testimonials: Testimonial[] = source === 'manual' ? asDocs(items) : await getFeaturedTestimonials()
  if (!testimonials.length) return null

  return (
    <section className="section overflow-hidden bg-sand-dark/60">
      <div className="container-site">
        <SectionHeading heading={heading} eyebrow="Client stories" />
        <Carousel label={heading ?? 'Testimonials'}>
          {testimonials.map((testimonial) => <TestimonialCard key={testimonial.id} testimonial={testimonial} />)}
        </Carousel>
        {youtubePlaylistUrl && (
          <a href={youtubePlaylistUrl} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand">
            <Icon name="youtube" /> Watch more client stories
          </a>
        )}
      </div>
    </section>
  )
}
