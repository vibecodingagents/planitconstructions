import type { Block } from 'payload'

import { linkGroup } from '@/fields/link'

export const AboutTeaserBlock: Block = {
  slug: 'aboutTeaser',
  interfaceName: 'AboutTeaserBlock',
  labels: { singular: 'About teaser', plural: 'About teasers' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea', required: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    linkGroup({ name: 'link' }),
  ],
}
