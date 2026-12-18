import type { GlobalConfig } from 'payload'

import { anyone, isStaff } from '@/access'
import { revalidateGlobal } from '@/hooks/revalidate'

export const Header: GlobalConfig = {
  slug: 'header',
  admin: { group: 'Layout' },
  access: { read: anyone, update: isStaff },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      maxRows: 8,
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true, admin: { width: '50%' } },
            { name: 'link', type: 'text', admin: { width: '50%', description: 'e.g. /projects' } },
          ],
        },
        {
          name: 'children',
          label: 'Dropdown items',
          type: 'array',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'label', type: 'text', required: true, admin: { width: '50%' } },
                { name: 'link', type: 'text', required: true, admin: { width: '50%' } },
              ],
            },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'ctaLabel', type: 'text', admin: { width: '50%' } },
        { name: 'ctaLink', type: 'text', admin: { width: '50%' } },
      ],
    },
  ],
  hooks: { afterChange: [revalidateGlobal] },
}
