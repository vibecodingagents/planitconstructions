import type { Block } from 'payload'

export const WorkStepsBlock: Block = {
  slug: 'workSteps',
  interfaceName: 'WorkStepsBlock',
  labels: { singular: 'Work steps', plural: 'Work steps' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'steps',
      type: 'array',
      minRows: 1,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'number', type: 'text', admin: { width: '20%', description: 'e.g. 01' } },
            { name: 'title', type: 'text', required: true, admin: { width: '80%' } },
          ],
        },
        { name: 'description', type: 'textarea' },
        { name: 'icon', type: 'upload', relationTo: 'media' },
      ],
    },
  ],
}
