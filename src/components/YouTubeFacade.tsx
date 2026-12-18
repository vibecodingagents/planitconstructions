'use client'

import Image from 'next/image'
import { useState } from 'react'

import { Icon } from './Icon'

/** Extracts the video id from watch, youtu.be, shorts and embed URLs. */
export const youtubeId = (url: string): string | null =>
  /(?:youtu\.be\/|v=|\/embed\/|\/shorts\/)([\w-]{11})/.exec(url)?.[1] ?? null

type Props = { url: string; title: string }

/** Shows a thumbnail and only loads the YouTube player after the visitor presses play. */
export function YouTubeFacade({ url, title }: Props) {
  const [playing, setPlaying] = useState(false)
  const id = youtubeId(url)
  if (!id) return null

  return (
    <div className="relative aspect-video overflow-hidden rounded-2xl bg-ink">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play video: ${title}`}>
          <Image src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" fill sizes="(min-width: 1024px) 33vw, 90vw" className="object-cover opacity-90" />
          <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-brand shadow-lg transition-transform group-hover:scale-110">
            <Icon name="play" size={26} />
          </span>
        </button>
      )}
    </div>
  )
}
