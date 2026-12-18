import type { Field, GlobalConfig } from 'payload'

import { anyone, isStaff } from '@/access'
import { revalidateGlobal } from '@/hooks/revalidate'

const linkRow: Field = {
  type: 'row',
  fields: [
    { name: 'label', type: 'text', required: true, admin: { width: '50%' } },
    { name: 'link', type: 'text', required: true, admin: { width: '50%' } },
  ],
}

export const Footer: GlobalConfig = {
  slug: 'footer',
  admin: { group: 'Layout' },
  access: { read: anyone, update: isStaff },
  fields: [
    {
      name: 'columns',
      type: 'array',
      maxRows: 4,
      fields: [
        { name: 'heading', type: 'text', required: true },
        { name: 'links', type: 'array', fields: [linkRow] },
      ],
    },
    { name: 'bottomText', type: 'text', admin: { description: 'e.g. © 2026 Planit Constructions. All rights reserved.' } },
    { name: 'legalLinks', type: 'array', fields: [linkRow] },
  ],
  hooks: { afterChange: [revalidateGlobal] },
}
