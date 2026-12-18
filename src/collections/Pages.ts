import { slugField, type CollectionConfig } from 'payload'

import { isStaff, publishedOrStaff } from '@/access'
import { pageBlocks } from '@/blocks'
import { seoFields } from '@/fields/seo'
import { revalidateHooks } from '@/hooks/revalidate'
import { draftsAndPreview } from './shared'

const preview = draftsAndPreview('pages')

export const Pages: CollectionConfig<'pages'> = {
  slug: 'pages',
  ...preview,
  admin: {
    ...preview.admin,
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    description:
      'Pages such as About, Work Cycle, Terms and Privacy. A page whose slug matches services, projects, careers, faqs or contact supplies the heading, intro sections and SEO for that listing page.',
  },
  defaultPopulate: { title: true, slug: true },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            { name: 'title', type: 'text', required: true },
            { name: 'intro', type: 'textarea', admin: { description: 'Short text shown under the page title.' } },
            { name: 'layout', type: 'blocks', blocks: pageBlocks, admin: { initCollapsed: true } },
          ],
        },
        { label: 'SEO', fields: [seoFields] },
      ],
    },
    slugField({ useAsSlug: 'title' }),
  ],
  hooks: revalidateHooks,
}
