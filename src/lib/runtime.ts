import type { postgresAdapter } from '@payloadcms/db-postgres'

type PoolConfig = Parameters<typeof postgresAdapter>[0]['pool']

/** True when running inside the Cloudflare Workers runtime (workerd). */
export const isCloudflareWorker =
  typeof navigator !== 'undefined' && navigator.userAgent === 'Cloudflare-Workers'

/**
 * Postgres connection settings.
 * - Node (local dev, build, seed): DATABASE_URI with a normal pool.
 * - Cloudflare Workers: the HYPERDRIVE binding's connection string. Sockets cannot be shared
 *   between Worker requests, so every connection is used once (Hyperdrive does the pooling).
 */
export const databaseConnection = async (): Promise<PoolConfig> => {
  if (!isCloudflareWorker) return { connectionString: process.env.DATABASE_URI ?? '' }

  const { getCloudflareContext } = await import('@opennextjs/cloudflare')
  const { env } = await getCloudflareContext({ async: true })
  return {
    connectionString: env.HYPERDRIVE?.connectionString ?? process.env.DATABASE_URI ?? '',
    max: 5,
    maxUses: 1,
  }
}
