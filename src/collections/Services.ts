import { slugField, type CollectionConfig } from 'payload'

import { isStaff, publishedOrStaff } from '@/access'
import { seoFields } from '@/fields/seo'
import { revalidateHooks } from '@/hooks/revalidate'
import { draftsAndPreview } from './shared'

const preview = draftsAndPreview('services')

export const Services: CollectionConfig<'services'> = {
  slug: 'services',
  ...preview,
  admin: {
    ...preview.admin,
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'order', '_status'],
  },
  defaultSort: 'order',
  defaultPopulate: { title: true, slug: true, shortDescription: true, icon: true, heroImage: true },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            { name: 'title', type: 'text', required: true },
            {
              type: 'row',
              fields: [
                { name: 'icon', type: 'upload', relationTo: 'media', admin: { width: '50%' } },
                { name: 'heroImage', type: 'upload', relationTo: 'media', admin: { width: '50%' } },
              ],
            },
            {
              name: 'shortDescription',
              type: 'textarea',
              required: true,
              admin: { description: 'Used on service cards.' },
            },
            { name: 'content', type: 'richText' },
            {
              name: 'gallery',
              type: 'array',
              fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
            },
            { name: 'faqs', type: 'relationship', relationTo: 'faqs', hasMany: true },
          ],
        },
        { label: 'SEO', fields: [seoFields] },
      ],
    },
    slugField({ useAsSlug: 'title' }),
    { name: 'order', type: 'number', defaultValue: 0, admin: { position: 'sidebar', description: 'Lower numbers show first.' } },
  ],
  hooks: revalidateHooks,
}
