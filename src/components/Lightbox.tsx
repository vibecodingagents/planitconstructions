'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

import { Icon } from './Icon'

export type LightboxImage = { src: string; alt: string; width: number; height: number }

type Props = {
  images: LightboxImage[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

/** Full-screen image viewer. Loaded on demand the first time a gallery image is opened. */
export default function Lightbox({ images, index, onClose, onNavigate }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const touchStart = useRef<number | null>(null)
  const image = images[index]
  const go = (step: number) => onNavigate((index + step + images.length) % images.length)

  useEffect(() => {
    const el = dialog.current
    if (el && !el.open) el.showModal()
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') onNavigate((index + 1) % images.length)
      if (event.key === 'ArrowLeft') onNavigate((index - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, images.length, onNavigate])

  if (!image) return null

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-label="Image viewer"
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-black/95 p-0 text-white backdrop:bg-black/80"
      onTouchStart={(event) => (touchStart.current = event.touches[0]?.clientX ?? null)}
      onTouchEnd={(event) => {
        const start = touchStart.current
        const end = event.changedTouches[0]?.clientX
        if (start != null && end != null && Math.abs(end - start) > 50) go(end < start ? 1 : -1)
        touchStart.current = null
      }}
    >
      <div className="relative h-full w-full">
        <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-contain p-4 sm:p-16" />
        <p className="absolute inset-x-0 bottom-4 text-center text-sm text-white/70">
          {index + 1} / {images.length} · {image.alt}
        </p>
        <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20">
          <Icon name="close" />
        </button>
        {images.length > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label="Previous image" className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20">
              <Icon name="chevronLeft" />
            </button>
            <button type="button" onClick={() => go(1)} aria-label="Next image" className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20">
              <Icon name="chevronRight" />
            </button>
          </>
        )}
      </div>
    </dialog>
  )
}
