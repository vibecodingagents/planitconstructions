import type { Metadata } from 'next'

import { RenderBlocks } from '@/blocks/RenderBlocks'
import { JsonLd } from '@/components/JsonLd'
import { getHomePage, getSiteSettings } from '@/lib/payload'
import { asDoc } from '@/utilities/doc'
import { buildMetadata } from '@/utilities/metadata'
import { absoluteURL, getServerSideURL } from '@/utilities/url'

export const generateMetadata = (): Promise<Metadata> => buildMetadata({ path: '/' })

export default async function HomePage() {
  const [home, settings] = await Promise.all([getHomePage(), getSiteSettings()])
  const logo = asDoc(settings.logo)
  const ogImage = asDoc(settings.defaultSeo?.ogImage)

  return (
    <>
      <RenderBlocks blocks={home.layout} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'GeneralContractor',
          '@id': `${getServerSideURL()}/#business`,
          name: settings.siteName,
          url: getServerSideURL(),
          description: settings.defaultSeo?.description ?? undefined,
          logo: logo?.url ? absoluteURL(logo.url) : undefined,
          image: ogImage?.url ? absoluteURL(ogImage.url) : undefined,
          telephone: settings.phones?.[0]?.number,
          email: settings.email ?? undefined,
          address: settings.address
            ? { '@type': 'PostalAddress', streetAddress: settings.address.replace(/\n/g, ', '), addressCountry: 'IN' }
            : undefined,
          hasMap: settings.mapLink ?? undefined,
          sameAs: settings.socials?.map((social) => social.url),
        }}
      />
    </>
  )
}
