import path from 'path'
import { fileURLToPath } from 'url'

import { postgresAdapter } from '@payloadcms/db-postgres'
import { resendAdapter } from '@payloadcms/email-resend'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { s3Storage } from '@payloadcms/storage-s3'
import { buildConfig, type Plugin } from 'payload'

import { FAQs } from './collections/FAQs'
import { Jobs } from './collections/Jobs'
import { Leads } from './collections/Leads'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Projects } from './collections/Projects'
import { Services } from './collections/Services'
import { Testimonials } from './collections/Testimonials'
import { Users } from './collections/Users'
import { editor } from './fields/lexical'
import { Footer } from './globals/Footer'
import { Header } from './globals/Header'
import { HomePage } from './globals/HomePage'
import { SiteSettings } from './globals/SiteSettings'
import { databaseConnection, loadSharp, workerLogger } from './lib/runtime'
import { getServerSideURL } from './utilities/url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

/** "Planit Constructions <noreply@planitconstructions.in>" → name + address. */
const parseFrom = (from = ''): { name: string; address: string } => {
  const match = /^\s*(.*?)\s*<([^>]+)>\s*$/.exec(from)
  return match
    ? { name: match[1], address: match[2] }
    : { name: 'Planit Constructions', address: from || 'noreply@planitconstructions.in' }
}

const sender = parseFrom(process.env.EMAIL_FROM)
const [db, sharp] = await Promise.all([databaseConnection(), loadSharp()])

const plugins: Plugin[] = [
  seoPlugin({
    uploadsCollection: 'media',
    generateTitle: ({ doc }) => (doc?.title ? `${doc.title} | Planit Constructions` : 'Planit Constructions'),
    generateDescription: ({ doc }) => doc?.shortDescription ?? '',
    generateURL: ({ doc, collectionSlug }) => {
      const prefix = collectionSlug === 'pages' ? '' : `/${collectionSlug}`
      return `${getServerSideURL()}${prefix}/${doc?.slug ?? ''}`
    },
  }),
  s3Storage({
    enabled: Boolean(process.env.S3_BUCKET),
    collections: {
      media: process.env.S3_PUBLIC_URL
        ? {
            disablePayloadAccessControl: true,
            generateFileURL: ({ filename, prefix }) =>
              [process.env.S3_PUBLIC_URL, prefix, filename].filter(Boolean).join('/'),
          }
        : true,
    },
    bucket: process.env.S3_BUCKET ?? '',
    config: {
      endpoint: process.env.S3_ENDPOINT || undefined,
      region: process.env.S3_REGION || 'auto',
      forcePathStyle: true,
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY_ID ?? '',
        secretAccessKey: process.env.S3_SECRET_ACCESS_KEY ?? '',
      },
    },
  }),
]

export default buildConfig({
  serverURL: getServerSideURL(),
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' · Planit Admin' },
    importMap: { baseDir: path.resolve(dirname) },
    livePreview: {
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 390, height: 844 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
        { label: 'Desktop', name: 'desktop', width: 1440, height: 900 },
      ],
    },
  },
  collections: [Pages, Services, Projects, Testimonials, FAQs, Jobs, Leads, Media, Users],
  globals: [SiteSettings, Header, Footer, HomePage],
  editor,
  db: postgresAdapter({ pool: db }),
  email: process.env.RESEND_API_KEY
    ? resendAdapter({
        apiKey: process.env.RESEND_API_KEY,
        defaultFromAddress: sender.address,
        defaultFromName: sender.name,
      })
    : undefined,
  plugins,
  secret: process.env.PAYLOAD_SECRET ?? '',
  // sharp is a native module and cannot run inside a Cloudflare Worker. Image sizes are
  // generated wherever Node runs (local admin, seed script); on Workers next/image resizes.
  sharp,
  logger: workerLogger,
  cors: [getServerSideURL()],
  csrf: [getServerSideURL()],
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
})
