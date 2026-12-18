'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'

import type { Media as MediaDoc } from '@/payload-types'
import { cn } from '@/utilities/cn'
import type { LightboxImage } from './Lightbox'
import { Media } from './Media'
import { mediaSrc } from '@/utilities/url'

// The lightbox JS is fetched only when a visitor first opens an image.
const Lightbox = dynamic(() => import('./Lightbox'), { ssr: false })

type Props = { images: MediaDoc[]; layout?: 'grid' | 'masonry' }

const toLightboxImage = (media: MediaDoc): LightboxImage => ({
  src: mediaSrc(media.sizes?.hero?.url ?? media.url ?? ''),
  alt: media.alt,
  width: media.sizes?.hero?.width ?? media.width ?? 1920,
  height: media.sizes?.hero?.height ?? media.height ?? 1280,
})

export function GalleryGrid({ images, layout = 'grid' }: Props) {
  const [open, setOpen] = useState<number | null>(null)
  if (!images.length) return null

  return (
    <>
      <ul className={cn(layout === 'masonry' ? 'columns-2 gap-3 sm:gap-4 lg:columns-3' : 'grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3')}>
        {images.map((media, i) => (
          <li key={media.id} className={cn(layout === 'masonry' && 'mb-3 break-inside-avoid sm:mb-4')}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open image: ${media.alt}`}
              className={cn('group relative block w-full overflow-hidden rounded-2xl bg-sand-dark', layout === 'grid' && 'aspect-[4/3]')}
            >
              <Media
                media={media}
                size="card"
                fill={layout === 'grid'}
                sizes="(min-width: 1024px) 33vw, 50vw"
                className={cn('transition-transform duration-500 group-hover:scale-105', layout === 'masonry' && 'h-auto w-full')}
              />
            </button>
          </li>
        ))}
      </ul>
      {open !== null && (
        <Lightbox images={images.map(toLightboxImage)} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />
      )}
    </>
  )
}
