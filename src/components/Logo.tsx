import Link from 'next/link'

import type { Media as MediaDoc } from '@/payload-types'
import { Media } from './Media'

type Props = { logo: MediaDoc | number | null | undefined; siteName: string; className?: string }

export function Logo({ logo, siteName, className }: Props) {
  return (
    <Link href="/" className={className} aria-label={`${siteName} home`}>
      {logo && typeof logo === 'object' ? (
        <Media media={logo} size="thumbnail" className="h-12 w-auto object-contain lg:h-14" sizes="160px" priority />
      ) : (
        <span className="font-serif text-xl tracking-tight sm:text-2xl">{siteName}</span>
      )}
    </Link>
  )
}
