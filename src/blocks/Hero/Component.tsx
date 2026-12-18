import { CMSLink } from '@/components/CMSLink'
import { Media } from '@/components/Media'
import type { HeroBlock as HeroBlockProps } from '@/payload-types'
import { asDoc } from '@/utilities/doc'
import { HeroVideo } from './HeroVideo'

type Props = HeroBlockProps & { priority?: boolean }

export function HeroBlock({ heading, subheading, backgroundImage, backgroundVideo, primaryCTA, secondaryCTA, priority }: Props) {
  const video = asDoc(backgroundVideo)
  return (
    <section className="relative isolate flex min-h-[80svh] items-end overflow-hidden bg-ink text-white">
      <Media media={backgroundImage} size="hero" fill priority={priority} sizes="100vw" className="-z-20" />
      {video?.url && video.mimeType && <div className="absolute inset-0 -z-20"><HeroVideo src={video.url} mimeType={video.mimeType} /></div>}
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/30 to-black/10" />
      <div className="container-site pb-16 pt-32 sm:pb-24">
        <h1 className="heading-xl max-w-4xl text-white">{heading}</h1>
        {subheading && <p className="mt-6 max-w-2xl text-lg text-white/85 sm:text-xl">{subheading}</p>}
        <div className="mt-9 flex flex-wrap gap-3">
          {primaryCTA?.label && <CMSLink href={primaryCTA.url} className="btn-primary">{primaryCTA.label}</CMSLink>}
          {secondaryCTA?.label && <CMSLink href={secondaryCTA.url} className="btn border border-white/70 text-white hover:bg-white hover:text-ink">{secondaryCTA.label}</CMSLink>}
        </div>
      </div>
    </section>
  )
}
