import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '@/access'
import { revalidateHooks } from '@/hooks/revalidate'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  admin: { group: 'Content', useAsTitle: 'name', defaultColumns: ['name', 'role', 'rating', 'featured'] },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'role', label: 'Role / location', type: 'text', admin: { width: '50%' } },
      ],
    },
    { name: 'quote', type: 'textarea', required: true },
    { name: 'photo', type: 'upload', relationTo: 'media' },
    {
      name: 'youtubeUrl',
      label: 'YouTube URL',
      type: 'text',
      admin: { description: 'Optional video testimonial. Loads only when the visitor presses play.' },
    },
    {
      type: 'row',
      fields: [
        { name: 'rating', type: 'number', min: 1, max: 5, defaultValue: 5, admin: { width: '50%' } },
        { name: 'featured', type: 'checkbox', defaultValue: false, admin: { width: '50%' } },
      ],
    },
  ],
  hooks: revalidateHooks,
}
