import Image from 'next/image'

import type { Media as MediaDoc } from '@/payload-types'
import { cn } from '@/utilities/cn'
import { mediaSrc } from '@/utilities/url'

type Size = 'thumbnail' | 'card' | 'hero'

type Props = {
  media: MediaDoc | number | null | undefined
  /** Which generated Media size to load as the source (falls back to the original). */
  size?: Size
  /** Fill the parent (which must be positioned) instead of using intrinsic dimensions. */
  fill?: boolean
  sizes?: string
  priority?: boolean
  className?: string
}

/** next/image for a Payload Media document, preferring the generated size closest to need. */
export function Media({ media, size = 'card', fill, sizes, priority, className }: Props) {
  if (!media || typeof media !== 'object' || !media.url) return null
  if (!media.mimeType?.startsWith('image/')) return null

  const variant = media.sizes?.[size]
  const src = mediaSrc(variant?.url ?? media.url)
  const width = variant?.width ?? media.width ?? 1200
  const height = variant?.height ?? media.height ?? 800
  const objectPosition =
    media.focalX != null && media.focalY != null ? `${media.focalX}% ${media.focalY}%` : undefined

  return (
    <Image
      src={src}
      alt={media.alt}
      {...(fill ? { fill: true } : { width, height })}
      sizes={sizes ?? (fill ? '100vw' : undefined)}
      // Next 16 replaced `priority`; above-the-fold images load eagerly at high priority.
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      className={cn('object-cover', className)}
      style={objectPosition ? { objectPosition } : undefined}
    />
  )
}
