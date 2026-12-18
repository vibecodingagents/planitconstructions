import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import type { RemotePattern } from 'next/dist/shared/lib/image-config'

const toPattern = (url: string | undefined): RemotePattern[] => {
  if (!url) return []
  const { hostname, protocol } = new URL(url)
  return [{ hostname, protocol: protocol.replace(':', '') as 'http' | 'https' }]
}

const nextConfig: NextConfig = {
  images: {
    localPatterns: [{ pathname: '/api/media/file/**' }],
    remotePatterns: [
      ...toPattern(process.env.NEXT_PUBLIC_SERVER_URL),
      ...toPattern(process.env.S3_PUBLIC_URL),
      { protocol: 'https', hostname: 'i.ytimg.com' },
    ],
    formats: ['image/avif', 'image/webp'],
  },
  // Packages with workerd-specific code. https://opennext.js.org/cloudflare/howtos/workerd
  serverExternalPackages: ['jose', 'pg-cloudflare'],
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }
    return webpackConfig
  },
  reactStrictMode: true,
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
