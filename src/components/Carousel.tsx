'use client'

import { Children, type ReactNode, useRef } from 'react'

import { Icon } from './Icon'

type Props = { children: ReactNode; label: string }

/** Scroll-snap carousel. Swipe on touch, arrow buttons on larger screens. No library. */
export function Carousel({ children, label }: Props) {
  const track = useRef<HTMLUListElement>(null)

  const scroll = (direction: 1 | -1) => {
    const el = track.current
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.85, behavior: 'smooth' })
  }

  return (
    <div className="relative" role="region" aria-roledescription="carousel" aria-label={label}>
      <ul ref={track} className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8">
        {Children.map(children, (child) => (
          <li className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[31.5%]">{child}</li>
        ))}
      </ul>
      <div className="mt-6 hidden justify-end gap-2 sm:flex">
        <button type="button" onClick={() => scroll(-1)} aria-label="Previous" className="grid size-12 place-items-center rounded-full border border-ink/20 hover:bg-ink hover:text-white">
          <Icon name="chevronLeft" />
        </button>
        <button type="button" onClick={() => scroll(1)} aria-label="Next" className="grid size-12 place-items-center rounded-full border border-ink/20 hover:bg-ink hover:text-white">
          <Icon name="chevronRight" />
        </button>
      </div>
    </div>
  )
}
