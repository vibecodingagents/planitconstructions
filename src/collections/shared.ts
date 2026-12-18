import type { CollectionConfig } from 'payload'

import { previewPath, type PreviewableCollection } from '@/utilities/previewPath'

/** Drafts with autosave (for live preview) plus preview links for a collection. */
export const draftsAndPreview = (
  collection: PreviewableCollection,
): Pick<CollectionConfig, 'versions'> & { admin: NonNullable<CollectionConfig['admin']> } => ({
  versions: {
    drafts: { autosave: { interval: 375 } },
    maxPerDoc: 30,
  },
  admin: {
    livePreview: { url: ({ data }) => previewPath(collection, data?.slug as string | undefined) },
    preview: (data) => previewPath(collection, data?.slug as string | undefined),
  },
})
