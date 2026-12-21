// Cloudflare Worker entry (wrangler.jsonc "main"). Wraps the worker OpenNext builds into
// .open-next/worker.js to fix two gaps between Next.js and Cloudflare static assets.
// Not type-checked (see tsconfig exclude): .open-next/ only exists after `opennextjs-cloudflare build`.
import { EmailMessage } from 'cloudflare:email'
import openNext from './.open-next/worker.js'

export { BucketCachePurge, DOQueueHandler, DOShardedTagCache } from './.open-next/worker.js'

const APP_CHUNKS = '/_next/static/chunks/app/'
const MEDIA_FILES = '/api/media/file/'

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    // 0. One address for the site: www and workers.dev redirect to NEXT_PUBLIC_SERVER_URL.
    const canonical = new URL(env.NEXT_PUBLIC_SERVER_URL)
    if (url.hostname !== canonical.hostname && url.hostname !== 'localhost') {
      return Response.redirect(`${canonical.origin}${url.pathname}${url.search}`, 301)
    }

    // 1. App chunk paths contain "(" ")" (route groups) and "[" "]" (dynamic segments). The asset router
    //    redirects each to its preferred spelling, and browsers that re-encode the path then loop.
    //    wrangler.jsonc sends these paths here first: follow those redirects here and return the file.
    if (url.pathname.startsWith(APP_CHUNKS)) {
      url.pathname = decodeURIComponent(url.pathname)
      let res = await env.ASSETS.fetch(new Request(url, request))
      for (let hops = 0; hops < 3 && res.status >= 300 && res.status < 400 && res.headers.has('location'); hops++) {
        res = await env.ASSETS.fetch(new Request(new URL(res.headers.get('location'), url), request))
      }
      return res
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
    // 3. Payload's email adapter (src/lib/email/cloudflareAdapter.ts) sends through this when the
    //    SEND_EMAIL Email Routing binding is configured. EmailMessage only exists in workerd.
    const mailer = env.SEND_EMAIL && {
      send: (from, to, raw) => env.SEND_EMAIL.send(new EmailMessage(from, to, raw)),
    }
    return openNext.fetch(request, { ...env, ASSETS: assets, MAILER: mailer || undefined }, ctx)
  },
}

export default worker
