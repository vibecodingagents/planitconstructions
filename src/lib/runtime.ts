import type { Config } from 'payload'
import type { getPlatformProxy } from 'wrangler'

/** True when running inside the Cloudflare Workers runtime (workerd). */
export const isCloudflareWorker =
  typeof navigator !== 'undefined' && navigator.userAgent === 'Cloudflare-Workers'

/**
 * The Cloudflare bindings (D1 database, R2 media bucket).
 * - In the Worker: the real bindings, from OpenNext.
 * - In Node (next dev/build, payload CLI, seed): wrangler's platform proxy. It uses a local
 *   D1/R2 under .wrangler/ unless CLOUDFLARE_REMOTE=true, which talks to the real Cloudflare
 *   resources (used by the deploy, migrate and seed scripts).
 */
export const cloudflareEnv = async (): Promise<CloudflareEnv> => {
  if (isCloudflareWorker) {
    const { getCloudflareContext } = await import('@opennextjs/cloudflare')
    return (await getCloudflareContext({ async: true })).env
  }
  // A computed specifier keeps wrangler (a Node-only CLI) out of the Worker bundle: bundlers
  // inline a plain string constant, but not the result of a call.
  const specifier = '__wrangler'.replaceAll('_', '')
  const wrangler = (await import(/* webpackIgnore: true */ specifier)) as { getPlatformProxy: typeof getPlatformProxy }
  const proxy = await wrangler.getPlatformProxy<CloudflareEnv>({
    environment: process.env.CLOUDFLARE_ENV,
    remoteBindings: process.env.CLOUDFLARE_REMOTE === 'true',
  })
  return proxy.env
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
