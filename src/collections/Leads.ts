import type { CollectionConfig } from 'payload'

import { isAdmin } from '@/access'
import { INDIAN_MOBILE_ERROR, normaliseIndianMobile } from '@/lib/validation'

export const leadStatusOptions = [
  { label: 'New', value: 'new' },
  { label: 'Contacted', value: 'contacted' },
  { label: 'Site visit', value: 'site-visit' },
  { label: 'Converted', value: 'converted' },
  { label: 'Lost', value: 'lost' },
] as const

/**
 * Enquiries from the "Request a call" form. The public cannot use the REST/GraphQL API
 * here: leads are created only by the `submitLead` server action through the Local API.
 */
export const Leads: CollectionConfig = {
  slug: 'leads',
  admin: {
    group: 'Admin',
    useAsTitle: 'name',
    defaultColumns: ['name', 'phone', 'service', 'status', 'createdAt'],
    hidden: ({ user }) => user?.role !== 'admin',
  },
  access: { create: isAdmin, read: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        {
          name: 'phone',
          type: 'text',
          required: true,
          admin: { width: '50%' },
          validate: (value: string | null | undefined) =>
            (value && normaliseIndianMobile(value) !== null) || INDIAN_MOBILE_ERROR,
        },
      ],
    },
    { name: 'email', type: 'email' },
    { name: 'message', type: 'textarea' },
    { name: 'service', type: 'relationship', relationTo: 'services' },
    {
      name: 'consent',
      type: 'checkbox',
      required: true,
      validate: (value: boolean | null | undefined) => value === true || 'Consent is required',
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [...leadStatusOptions],
      admin: { position: 'sidebar' },
    },
    { name: 'sourcePage', type: 'text', admin: { position: 'sidebar', readOnly: true } },
    { name: 'notes', label: 'Internal notes', type: 'textarea', admin: { position: 'sidebar' } },
    {
      name: 'ipHash',
      type: 'text',
      index: true,
      admin: { hidden: true },
    },
  ],
}
