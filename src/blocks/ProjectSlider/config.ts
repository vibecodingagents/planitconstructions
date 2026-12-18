import type { Block } from 'payload'

export const ProjectSliderBlock: Block = {
  slug: 'projectSlider',
  interfaceName: 'ProjectSliderBlock',
  labels: { singular: 'Project slider', plural: 'Project sliders' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'source',
      type: 'select',
      required: true,
      defaultValue: 'featured',
      options: [
        { label: 'Featured projects', value: 'featured' },
        { label: 'Choose manually', value: 'manual' },
      ],
    },
    {
      name: 'projects',
      type: 'relationship',
      relationTo: 'projects',
      hasMany: true,
      admin: { condition: (_, siblingData) => siblingData?.source === 'manual' },
    },
  ],
}
