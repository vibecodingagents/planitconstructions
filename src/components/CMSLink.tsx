import Link from 'next/link'
import type { ReactNode } from 'react'

type Props = {
  href: string | null | undefined
  className?: string
  children: ReactNode
  ariaLabel?: string
}

const isInternal = (href: string): boolean => href.startsWith('/') && !href.startsWith('//')

/** A link whose URL comes from the CMS: next/link for site paths, <a> for everything else. */
export function CMSLink({ href, className, children, ariaLabel }: Props) {
  if (!href) return null
  if (isInternal(href)) {
    return (
      <Link href={href} className={className} aria-label={ariaLabel}>
        {children}
      </Link>
    )
  }
  const external = /^https?:/.test(href)
  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
