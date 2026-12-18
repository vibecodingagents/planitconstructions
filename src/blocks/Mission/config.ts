import type { Block } from 'payload'

export const MissionBlock: Block = {
  slug: 'mission',
  interfaceName: 'MissionBlock',
  labels: { singular: 'Mission', plural: 'Missions' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea', required: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
  ],
}
