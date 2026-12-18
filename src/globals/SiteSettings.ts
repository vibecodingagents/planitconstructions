import type { GlobalConfig } from 'payload'

import { anyone, isAdmin } from '@/access'
import { revalidateGlobal } from '@/hooks/revalidate'

export const socialPlatformOptions = [
  { label: 'Instagram', value: 'instagram' },
  { label: 'Facebook', value: 'facebook' },
  { label: 'YouTube', value: 'youtube' },
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'X (Twitter)', value: 'x' },
  { label: 'Pinterest', value: 'pinterest' },
] as const

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: { group: 'Admin', hidden: ({ user }) => user?.role !== 'admin' },
  access: { read: anyone, update: isAdmin },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Brand',
          fields: [
            { name: 'siteName', type: 'text', required: true, defaultValue: 'Planit Constructions' },
            {
              type: 'row',
              fields: [
                { name: 'logo', type: 'upload', relationTo: 'media', admin: { width: '33%', description: 'For light backgrounds' } },
                { name: 'logoDark', type: 'upload', relationTo: 'media', admin: { width: '33%', description: 'For dark backgrounds' } },
                { name: 'favicon', type: 'upload', relationTo: 'media', admin: { width: '33%' } },
              ],
            },
            {
              name: 'brochure',
              type: 'upload',
              relationTo: 'media',
              filterOptions: { mimeType: { equals: 'application/pdf' } },
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            {
              name: 'phones',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', admin: { width: '40%', description: 'e.g. Sales' } },
                    { name: 'number', type: 'text', required: true, admin: { width: '60%', description: 'e.g. +91 98765 43210' } },
                  ],
                },
              ],
            },
            {
              name: 'whatsappNumber',
              type: 'text',
              admin: { description: 'International format without spaces, e.g. 919876543210' },
            },
            { name: 'email', type: 'email' },
            { name: 'address', type: 'textarea' },
            {
              name: 'mapEmbedUrl',
              type: 'text',
              admin: { description: 'Google Maps → Share → Embed a map → copy the src URL.' },
            },
            { name: 'mapLink', type: 'text', admin: { description: 'Google Maps link for "Get directions".' } },
            {
              name: 'socials',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'platform', type: 'select', required: true, options: [...socialPlatformOptions], admin: { width: '40%' } },
                    { name: 'url', type: 'text', required: true, admin: { width: '60%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Default SEO',
          fields: [
            {
              name: 'defaultSeo',
              type: 'group',
              fields: [
                { name: 'title', type: 'text' },
                { name: 'description', type: 'textarea' },
                { name: 'ogImage', type: 'upload', relationTo: 'media' },
              ],
            },
          ],
        },
      ],
    },
  ],
  hooks: { afterChange: [revalidateGlobal] },
}
