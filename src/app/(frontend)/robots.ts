import type { MetadataRoute } from 'next'

import { absoluteURL } from '@/utilities/url'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api', '/next'] }],
    sitemap: absoluteURL('/sitemap.xml'),
  }
}
