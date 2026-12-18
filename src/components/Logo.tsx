import Link from 'next/link'

import type { Media as MediaDoc } from '@/payload-types'
import { Media } from './Media'

type Props = { logo: MediaDoc | number | null | undefined; siteName: string; className?: string }

export function Logo({ logo, siteName, className }: Props) {
  return (
    <Link href="/" className={className} aria-label={`${siteName} home`}>
      {logo && typeof logo === 'object' ? (
        <Media media={logo} size="thumbnail" className="h-10 w-auto object-contain" sizes="200px" priority />
      ) : (
        <span className="font-serif text-xl tracking-tight sm:text-2xl">{siteName}</span>
      )}
    </Link>
  )
}
