import { CMSLink } from './CMSLink'
import { Icon } from './Icon'
import { telHref, whatsappHref } from '@/utilities/contact'

type Props = {
  phone: string | null | undefined
  whatsappNumber: string | null | undefined
  cta: { label: string; link: string } | null
}

/** Sticky bottom bar on phones: Call, WhatsApp and the header CTA. */
export function MobileCallBar({ phone, whatsappNumber, cta }: Props) {
  if (!phone && !whatsappNumber && !cta) return null
  const item = 'flex flex-1 flex-col items-center justify-center gap-0.5 py-2 text-xs font-semibold'
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
      {phone && (
        <a href={telHref(phone)} className={`${item} text-ink`}>
          <Icon name="phone" /> Call
        </a>
      )}
      {whatsappNumber && (
        <a href={whatsappHref(whatsappNumber)} target="_blank" rel="noopener noreferrer" className={`${item} text-[#128c4a]`}>
          <Icon name="whatsapp" /> WhatsApp
        </a>
      )}
      {cta && (
        <CMSLink href={cta.link} className={`${item} bg-brand text-white`}>
          <Icon name="arrowRight" /> {cta.label}
        </CMSLink>
      )}
    </nav>
  )
}
