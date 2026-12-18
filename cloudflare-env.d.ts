// Bindings declared in wrangler.jsonc. Regenerate the full runtime types with `pnpm cf:typegen`.
interface CloudflareEnv {
  ASSETS: Fetcher
  /** Payload's database (Cloudflare D1). */
  D1: Parameters<typeof import('@payloadcms/db-d1-sqlite').sqliteD1Adapter>[0]['binding']
  /** Uploaded media (Cloudflare R2). */
  R2: import('@payloadcms/storage-r2').R2StorageOptions['bucket']
}

interface Fetcher {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>
}
