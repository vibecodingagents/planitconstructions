import type { Metadata, Viewport } from 'next'
import { Fraunces, Manrope } from 'next/font/google'
import { draftMode } from 'next/headers'
import type { ReactNode } from 'react'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { LivePreviewListener } from '@/components/LivePreviewListener'
import { MobileCallBar } from '@/components/MobileCallBar'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { getHeader, getSiteSettings } from '@/lib/payload'
import { asDoc } from '@/utilities/doc'
import { getServerSideURL } from '@/utilities/url'
import './globals.css'

const serif = Fraunces({ subsets: ['latin'], variable: '--font-serif', display: 'swap', axes: ['opsz'] })
const sans = Manrope({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

export const viewport: Viewport = { themeColor: '#f7f4ee', width: 'device-width', initialScale: 1 }

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings()
  const favicon = asDoc(settings.favicon)
  return {
    metadataBase: new URL(getServerSideURL()),
    title: settings.defaultSeo?.title || settings.siteName,
    description: settings.defaultSeo?.description || undefined,
    icons: favicon?.url ? { icon: favicon.url, apple: favicon.url } : undefined,
  }
}

export default async function FrontendLayout({ children }: { children: ReactNode }) {
  const [settings, header, { isEnabled: draft }] = await Promise.all([getSiteSettings(), getHeader(), draftMode()])
  const cta = header.ctaLabel && header.ctaLink ? { label: header.ctaLabel, link: header.ctaLink } : null

  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        {draft && <LivePreviewListener />}
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton number={settings.whatsappNumber} />
        <MobileCallBar phone={settings.phones?.[0]?.number} whatsappNumber={settings.whatsappNumber} cta={cta} />
      </body>
    </html>
  )
}
