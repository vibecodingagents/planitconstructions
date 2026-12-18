import { revalidatePath } from 'next/cache'
import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
  RequestContext,
} from 'payload'

type MaybeVersioned = { _status?: 'draft' | 'published' | null }

/**
 * Content is cross-referenced across the site (services in the footer and lead form,
 * projects on the home page, testimonials in blocks…), so any published change
 * revalidates the whole site. Static pages are then rebuilt on the next request.
 */
const revalidateSite = (context: RequestContext): void => {
  if (context.disableRevalidate) return
  revalidatePath('/', 'layout')
  revalidatePath('/sitemap.xml')
}

const affectsLiveSite = (doc: MaybeVersioned, previousDoc?: MaybeVersioned): boolean =>
  doc._status === undefined ||
  doc._status === 'published' ||
  previousDoc?._status === 'published'

export const revalidateAfterChange: CollectionAfterChangeHook = ({ doc, previousDoc, req }) => {
  if (affectsLiveSite(doc as MaybeVersioned, previousDoc as MaybeVersioned | undefined)) {
    revalidateSite(req.context)
  }
  return doc
}

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ doc, req }) => {
  revalidateSite(req.context)
  return doc
}

export const revalidateGlobal: GlobalAfterChangeHook = ({ doc, req }) => {
  revalidateSite(req.context)
  return doc
}

export const revalidateHooks = {
  afterChange: [revalidateAfterChange],
  afterDelete: [revalidateAfterDelete],
}
