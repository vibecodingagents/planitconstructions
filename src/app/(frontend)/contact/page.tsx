import type { Metadata } from 'next'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Icon } from '@/components/Icon'
import { LeadFormSection } from '@/components/LeadFormSection'
import { PageHeader } from '@/components/PageHeader'
import { getListingPage, listingMetadata } from '@/lib/listing'
import { getSiteSettings } from '@/lib/payload'
import { telHref, whatsappHref } from '@/utilities/contact'

export const generateMetadata = (): Promise<Metadata> => listingMetadata('contact', 'Contact us')

export default async function ContactPage() {
  const [page, settings] = await Promise.all([getListingPage('contact'), getSiteSettings()])
  const title = page?.title ?? 'Contact us'

  return (
    <>
      <PageHeader title={title} intro={page?.intro} crumbs={[{ label: title, href: '/contact' }]} />
      <section className="container-site grid gap-12 pb-20 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-8">
          {settings.phones?.length ? (
            <div>
              <h2 className="eyebrow mb-3 font-sans">Call us</h2>
              <ul className="space-y-2">
                {settings.phones.map((phone) => (
                  <li key={phone.id}>
                    <a href={telHref(phone.number)} className="flex items-center gap-3 font-serif text-2xl hover:text-brand">
                      <Icon name="phone" /> {phone.number}
                    </a>
                    {phone.label && <span className="ml-8 text-sm text-ink-muted">{phone.label}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {settings.whatsappNumber && (
            <a href={whatsappHref(settings.whatsappNumber)} target="_blank" rel="noopener noreferrer" className="btn bg-[#25d366] text-white hover:bg-[#1ebe5b]">
              <Icon name="whatsapp" /> Chat on WhatsApp
            </a>
          )}
          {settings.email && (
            <div>
              <h2 className="eyebrow mb-3 font-sans">Email</h2>
              <a href={`mailto:${settings.email}`} className="text-lg hover:text-brand">{settings.email}</a>
            </div>
          )}
          {settings.address && (
            <div>
              <h2 className="eyebrow mb-3 font-sans">Office</h2>
              <p className="whitespace-pre-line text-lg">{settings.address}</p>
              {settings.mapLink && (
                <a href={settings.mapLink} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 font-semibold text-brand">
                  <Icon name="pin" size={18} /> Get directions
                </a>
              )}
            </div>
          )}
        </div>
        <div className="rounded-3xl bg-white p-5 shadow-sm sm:p-10">
          <h2 className="mb-6 text-3xl">Request a call</h2>
          <LeadFormSection />
        </div>
      </section>
      {settings.mapEmbedUrl && (
        <section className="container-site pb-20">
          <iframe
            src={settings.mapEmbedUrl}
            title={`Map showing ${settings.siteName}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[420px] w-full rounded-3xl border-0 bg-sand-dark"
          />
        </section>
      )}
      <RenderBlocks blocks={page?.layout} />
    </>
  )
}
