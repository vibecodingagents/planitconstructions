import type { Block } from 'payload'

import { linkGroup } from '@/fields/link'

export const CTABlock: Block = {
  slug: 'cta',
  interfaceName: 'CTABlock',
  labels: { singular: 'Call to action', plural: 'Calls to action' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    {
      name: 'showLeadForm',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Show the "Request a call" form inside this section.' },
    },
    linkGroup({ name: 'button' }),
  ],
}
