// Bindings declared in wrangler.jsonc. Regenerate the full runtime types with `pnpm cf:typegen`.
interface CloudflareEnv {
  ASSETS: Fetcher
  HYPERDRIVE?: { connectionString: string }
}

interface Fetcher {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>
}
