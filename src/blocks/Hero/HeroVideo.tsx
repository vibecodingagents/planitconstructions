'use client'

import { useSyncExternalStore } from 'react'

const QUERY = '(min-width: 768px) and (prefers-reduced-motion: no-preference)'

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY)
  media.addEventListener('change', onChange)
  return () => media.removeEventListener('change', onChange)
}

/** Background video that only loads on tablet/desktop and when motion is allowed. */
export function HeroVideo({ src, mimeType }: { src: string; mimeType: string }) {
  const enabled = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false)
  if (!enabled) return null
  return (
    <video autoPlay muted loop playsInline aria-hidden="true" className="absolute inset-0 h-full w-full object-cover">
      <source src={src} type={mimeType} />
    </video>
  )
}
