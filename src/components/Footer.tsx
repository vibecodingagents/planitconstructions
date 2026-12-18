import { getFooter, getSiteSettings } from '@/lib/payload'
import { telHref } from '@/utilities/contact'
import { CMSLink } from './CMSLink'
import { Icon } from './Icon'
import { Logo } from './Logo'

export async function Footer() {
  const [footer, settings] = await Promise.all([getFooter(), getSiteSettings()])
  const brochure = settings.brochure && typeof settings.brochure === 'object' ? settings.brochure : null

  return (
    <footer className="bg-ink pb-24 pt-16 text-white/80 lg:pb-10">
      <div className="container-site grid gap-12 lg:grid-cols-[1.3fr_2fr]">
        <div className="space-y-5">
          <Logo logo={settings.logoDark ?? settings.logo} siteName={settings.siteName} className="text-white" />
          {settings.address && <p className="flex gap-3 whitespace-pre-line"><Icon name="pin" className="mt-0.5 shrink-0" />{settings.address}</p>}
          <ul className="space-y-2">
            {settings.phones?.map((phone) => (
              <li key={phone.id}>
                <a href={telHref(phone.number)} className="flex gap-3 hover:text-white">
                  <Icon name="phone" className="mt-0.5 shrink-0" />
                  {phone.label ? `${phone.label}: ` : ''}{phone.number}
                </a>
              </li>
            ))}
            {settings.email && (
              <li>
                <a href={`mailto:${settings.email}`} className="flex gap-3 hover:text-white">
                  <Icon name="mail" className="mt-0.5 shrink-0" /> {settings.email}
                </a>
              </li>
            )}
          </ul>
          {brochure?.url && (
            <a href={brochure.url} download className="btn-light min-h-11">
              <Icon name="download" size={18} /> Download brochure
            </a>
          )}
          {settings.socials?.length ? (
            <ul className="flex gap-2 pt-2">
              {settings.socials.map((social) => (
                <li key={social.id}>
                  <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.platform} className="grid size-11 place-items-center rounded-full border border-white/20 hover:border-white hover:text-white">
                    <Icon name={social.platform} size={18} />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="grid gap-10 sm:grid-cols-3">
          {footer.columns?.map((column) => (
            <div key={column.id}>
              <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-accent">{column.heading}</h2>
              <ul className="space-y-2.5">
                {column.links?.map((link) => (
                  <li key={link.id}>
                    <CMSLink href={link.link} className="hover:text-white">{link.label}</CMSLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container-site mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
        {footer.bottomText && <p>{footer.bottomText}</p>}
        {footer.legalLinks?.length ? (
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {footer.legalLinks.map((link) => (
              <li key={link.id}>
                <CMSLink href={link.link} className="hover:text-white">{link.label}</CMSLink>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </footer>
  )
}
