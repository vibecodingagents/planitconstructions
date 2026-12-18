'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

import { CMSLink } from '../CMSLink'
import { Icon } from '../Icon'

type NavLink = { label: string; link: string | null }
type Props = {
  items: (NavLink & { children: { label: string; link: string }[] })[]
  cta: { label: string; link: string } | null
}

export function MobileMenu({ items, cta }: Props) {
  const pathname = usePathname()
  // The menu stays open only on the page where it was opened, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname
  const setOpen = (next: boolean) => setOpenOn(next ? pathname : null)
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        className="grid size-11 place-items-center rounded-full bg-ink text-white"
      >
        <Icon name={open ? 'close' : 'menu'} />
      </button>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-sand px-5 pb-28 pt-6"
      >
        <ul className="divide-y divide-line">
          {items.map((item) => (
            <li key={item.label} className="py-3">
              <CMSLink href={item.link} className="block py-1 font-serif text-2xl">
                {item.label}
              </CMSLink>
              {!item.link && <span className="block py-1 font-serif text-2xl">{item.label}</span>}
              {item.children.length > 0 && (
                <ul className="mt-2 grid gap-1 pl-1">
                  {item.children.map((child) => (
                    <li key={child.link}>
                      <CMSLink href={child.link} className="block py-1.5 text-ink-soft">
                        {child.label}
                      </CMSLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        {cta && (
          <CMSLink href={cta.link} className="btn-primary mt-6 w-full">
            {cta.label}
          </CMSLink>
        )}
      </nav>
    </div>
  )
}
