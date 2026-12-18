import { slugField, type CollectionConfig } from 'payload'

import { isStaff, publishedOrStaff } from '@/access'
import { seoFields } from '@/fields/seo'
import { revalidateHooks } from '@/hooks/revalidate'
import { draftsAndPreview } from './shared'

const preview = draftsAndPreview('projects')

export const projectStatusOptions = [
  { label: 'Completed', value: 'completed' },
  { label: 'Ongoing', value: 'ongoing' },
] as const

export const projectCategoryOptions = [
  { label: 'Residential', value: 'residential' },
  { label: 'Commercial', value: 'commercial' },
  { label: 'Interiors', value: 'interiors' },
  { label: 'Renovation', value: 'renovation' },
  { label: 'Landscaping', value: 'landscaping' },
] as const

export const Projects: CollectionConfig<'projects'> = {
  slug: 'projects',
  ...preview,
  admin: {
    ...preview.admin,
    group: 'Content',
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'category', 'featured', '_status'],
  },
  defaultSort: '-year',
  defaultPopulate: {
    title: true,
    slug: true,
    status: true,
    category: true,
    location: true,
    year: true,
    areaSqft: true,
    coverImage: true,
  },
  access: { read: publishedOrStaff, create: isStaff, update: isStaff, delete: isStaff },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Details',
          fields: [
            { name: 'title', type: 'text', required: true },
            {
              type: 'row',
              fields: [
                { name: 'status', type: 'select', required: true, defaultValue: 'completed', enumName: 'enum_projects_build_status', options: [...projectStatusOptions], admin: { width: '50%' } },
                { name: 'category', type: 'select', required: true, defaultValue: 'residential', options: [...projectCategoryOptions], admin: { width: '50%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'location', type: 'text', admin: { width: '40%' } },
                { name: 'areaSqft', label: 'Area (sq ft)', type: 'number', min: 0, admin: { width: '30%' } },
                { name: 'year', type: 'number', min: 1950, max: 2100, admin: { width: '30%' } },
              ],
            },
            { name: 'coverImage', type: 'upload', relationTo: 'media', required: true },
            {
              name: 'gallery',
              type: 'array',
              admin: { description: 'Alt text is taken from each image in the Media library.' },
              fields: [{ name: 'image', type: 'upload', relationTo: 'media', required: true }],
            },
            { name: 'description', type: 'richText' },
            { name: 'services', type: 'relationship', relationTo: 'services', hasMany: true },
          ],
        },
        { label: 'SEO', fields: [seoFields] },
      ],
    },
    slugField({ useAsSlug: 'title' }),
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Show in the home page project slider.' },
    },
  ],
  hooks: revalidateHooks,
}
