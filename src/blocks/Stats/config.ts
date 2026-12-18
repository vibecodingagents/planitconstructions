import type { Block } from 'payload'

export const StatsBlock: Block = {
  slug: 'stats',
  interfaceName: 'StatsBlock',
  labels: { singular: 'Stats', plural: 'Stats' },
  fields: [
    {
      name: 'items',
      type: 'array',
      minRows: 1,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'number', type: 'text', required: true, admin: { width: '40%', description: 'e.g. 150+' } },
            { name: 'label', type: 'text', required: true, admin: { width: '60%', description: 'e.g. Homes built' } },
          ],
        },
      ],
    },
  ],
}
