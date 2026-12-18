// Cloudflare Worker entry (wrangler.jsonc "main"). Wraps the worker OpenNext builds into
// .open-next/worker.js to fix two gaps between Next.js and Cloudflare static assets.
// Not type-checked (see tsconfig exclude): .open-next/ only exists after `opennextjs-cloudflare build`.
import openNext from './.open-next/worker.js'

export { BucketCachePurge, DOQueueHandler, DOShardedTagCache } from './.open-next/worker.js'

const APP_CHUNKS = '/_next/static/chunks/app/'
const MEDIA_FILES = '/api/media/file/'

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)

    // 1. Route-group chunks such as /_next/static/chunks/app/(frontend)/page.js contain "(" and ")".
    //    Some clients send them percent-encoded and the asset router answers with a redirect to the
    //    other spelling, which can loop. wrangler.jsonc sends these paths here first; serve the file.
    if (url.pathname.startsWith(APP_CHUNKS)) {
      url.pathname = decodeURIComponent(url.pathname)
      return env.ASSETS.fetch(new Request(url, request))
    }

    // 2. next/image reads same-origin images from static assets only, but uploads live in R2
    //    behind /api/media/file/. Let the image optimizer fetch those from this Worker instead.
    const assets = {
      async fetch(input, init) {
        const target = new URL(input instanceof Request ? input.url : input)
        if (!target.pathname.startsWith(MEDIA_FILES)) return env.ASSETS.fetch(input, init)
        // The optimizer reads the body with a byte (BYOB) reader, so hand it a buffered body.
        const res = await openNext.fetch(new Request(target), env, ctx)
        return new Response(await res.arrayBuffer(), res)
      },
    }
    return openNext.fetch(request, { ...env, ASSETS: assets }, ctx)
  },
}

export default worker
