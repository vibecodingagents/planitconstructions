import { GalleryGrid } from '@/components/GalleryGrid'
import type { GalleryBlock as Props, Media } from '@/payload-types'
import { asDoc } from '@/utilities/doc'
import { SectionHeading } from '../SectionHeading'

export function GalleryBlock({ heading, images, layout }: Props) {
  const media = (images ?? []).map((item) => asDoc<Media>(item.image)).filter((m): m is Media => m !== null)
  if (!media.length) return null
  return (
    <section className="section container-site">
      <SectionHeading heading={heading} eyebrow="Gallery" />
      <GalleryGrid images={media} layout={layout} />
    </section>
  )
}
