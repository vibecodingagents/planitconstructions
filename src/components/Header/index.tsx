import { getHeader, getSiteSettings } from '@/lib/payload'
import { telHref, whatsappHref } from '@/utilities/contact'
import { CMSLink } from '../CMSLink'
import { Icon } from '../Icon'
import { Logo } from '../Logo'
import { MobileMenu } from './MobileMenu'

export async function Header() {
  const [header, settings] = await Promise.all([getHeader(), getSiteSettings()])
  const navItems = header.navItems ?? []
  const phone = settings.phones?.[0]?.number

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-sand/90 backdrop-blur-md">
      <div className="container-site flex h-16 items-center justify-between gap-4 lg:h-20">
        <Logo logo={settings.logo} siteName={settings.siteName} />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id} className="group relative">
                <CMSLink href={item.link ?? undefined} className="inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:text-brand">
                  {item.label}
                  {item.children?.length ? <Icon name="chevronDown" size={14} /> : null}
                </CMSLink>
                {item.children?.length ? (
                  <ul className="invisible absolute left-0 top-full min-w-56 translate-y-1 rounded-2xl border border-line bg-white p-2 opacity-0 shadow-lg transition-all duration-200 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                    {item.children.map((child) => (
                      <li key={child.id}>
                        <CMSLink href={child.link} className="block rounded-xl px-4 py-2.5 text-sm text-ink-soft hover:bg-sand hover:text-brand">
                          {child.label}
                        </CMSLink>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {phone && (
            <a href={telHref(phone)} className="hidden items-center gap-2 text-sm font-semibold text-ink xl:inline-flex">
              <Icon name="phone" size={16} /> {phone}
            </a>
          )}
          {header.ctaLabel && header.ctaLink && (
            <CMSLink href={header.ctaLink} className="btn-primary hidden min-h-11 lg:inline-flex">
              {header.ctaLabel}
            </CMSLink>
          )}
          {phone && (
            <a href={telHref(phone)} aria-label={`Call ${phone}`} className="grid size-11 place-items-center rounded-full bg-white text-ink lg:hidden">
              <Icon name="phone" />
            </a>
          )}
          {settings.whatsappNumber && (
            <a href={whatsappHref(settings.whatsappNumber)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="grid size-11 place-items-center rounded-full bg-[#25d366] text-white lg:hidden">
              <Icon name="whatsapp" />
            </a>
          )}
          <MobileMenu
            items={navItems.map((item) => ({
              label: item.label,
              link: item.link ?? null,
              children: (item.children ?? []).map((child) => ({ label: child.label, link: child.link })),
            }))}
            cta={header.ctaLabel && header.ctaLink ? { label: header.ctaLabel, link: header.ctaLink } : null}
          />
        </div>
      </div>
    </header>
  )
}
