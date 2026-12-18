import type { GlobalConfig } from 'payload'

import { anyone, isStaff } from '@/access'
import { homeBlocks } from '@/blocks'
import { revalidateGlobal } from '@/hooks/revalidate'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home Page',
  admin: { group: 'Layout' },
  access: { read: anyone, update: isStaff },
  fields: [
    {
      name: 'layout',
      type: 'blocks',
      blocks: homeBlocks,
      admin: { initCollapsed: true, description: 'Add, remove and reorder the sections of the home page.' },
    },
  ],
  hooks: { afterChange: [revalidateGlobal] },
}
