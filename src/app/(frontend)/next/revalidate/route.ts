import { revalidatePath } from 'next/cache'
import type { NextRequest } from 'next/server'

/**
 * Manual escape hatch: POST /next/revalidate with header `x-revalidate-secret: <REVALIDATE_SECRET>`
 * rebuilds every page. Normal edits already revalidate through Payload afterChange hooks.
 */
export async function POST(req: NextRequest): Promise<Response> {
  const secret = process.env.REVALIDATE_SECRET
  if (!secret || req.headers.get('x-revalidate-secret') !== secret) {
    return Response.json({ revalidated: false }, { status: 401 })
  }
  revalidatePath('/', 'layout')
  revalidatePath('/sitemap.xml')
  return Response.json({ revalidated: true, at: new Date().toISOString() })
}
