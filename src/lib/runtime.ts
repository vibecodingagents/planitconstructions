import type { postgresAdapter } from '@payloadcms/db-postgres'
import type { Config } from 'payload'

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

type Sharp = NonNullable<Config['sharp']>

/**
 * sharp is a native module and cannot load in workerd, so it is imported only under Node.
 * The specifier is a variable so bundlers (webpack, OpenNext's esbuild) leave it out of the
 * Worker bundle; Node resolves it from node_modules at runtime.
 */
export const loadSharp = async (): Promise<Sharp | undefined> => {
  if (isCloudflareWorker) return undefined
  const specifier = 'sharp'
  const mod = (await import(/* webpackIgnore: true */ specifier)) as { default: Sharp }
  return mod.default
}

/** Payload logs through pino, whose default output is lost in workerd: route it to console. */
export const workerLogger = isCloudflareWorker
  ? {
      options: { level: process.env.PAYLOAD_LOG_LEVEL || 'info' },
      destination: { write: (message: string) => console.log(message) },
    }
  : undefined
