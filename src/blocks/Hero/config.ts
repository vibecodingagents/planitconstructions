import type { Block } from 'payload'

import { linkGroup } from '@/fields/link'

export const HeroBlock: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: 'Hero', plural: 'Heroes' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'subheading', type: 'textarea' },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Shown as the background, and as the poster while a video loads.' },
    },
    {
      name: 'backgroundVideo',
      type: 'upload',
      relationTo: 'media',
      filterOptions: { mimeType: { contains: 'video' } },
      admin: { description: 'Optional muted looping video (MP4/WebM). Used instead of the image on larger screens.' },
    },
    linkGroup({ name: 'primaryCTA', label: 'Primary button' }),
    linkGroup({ name: 'secondaryCTA', label: 'Secondary button' }),
  ],
}
