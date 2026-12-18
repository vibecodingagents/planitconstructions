import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '@/access'
import { revalidateHooks } from '@/hooks/revalidate'

export const Jobs: CollectionConfig = {
  slug: 'jobs',
  admin: { group: 'Content', useAsTitle: 'title', defaultColumns: ['title', 'location', 'type', 'isOpen'] },
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        { name: 'location', type: 'text', admin: { width: '50%' } },
        {
          name: 'type',
          type: 'select',
          required: true,
          defaultValue: 'full-time',
          options: [
            { label: 'Full-time', value: 'full-time' },
            { label: 'Contract', value: 'contract' },
          ],
          admin: { width: '50%' },
        },
      ],
    },
    { name: 'description', type: 'richText' },
    { name: 'isOpen', label: 'Open for applications', type: 'checkbox', defaultValue: true },
  ],
  hooks: revalidateHooks,
}
