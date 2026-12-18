import type { CollectionConfig } from 'payload'

import { anyone, isStaff } from '@/access'
import { revalidateHooks } from '@/hooks/revalidate'

export const faqCategoryOptions = [
  { label: 'General', value: 'general' },
  { label: 'Cost & payments', value: 'cost' },
  { label: 'Design', value: 'design' },
  { label: 'Construction', value: 'construction' },
  { label: 'Interiors', value: 'interiors' },
] as const

export const FAQs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'FAQ', plural: 'FAQs' },
  admin: { group: 'Content', useAsTitle: 'question', defaultColumns: ['question', 'category', 'order'] },
  defaultSort: 'order',
  access: { read: anyone, create: isStaff, update: isStaff, delete: isStaff },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'richText', required: true },
    {
      type: 'row',
      fields: [
        { name: 'category', type: 'select', required: true, defaultValue: 'general', options: [...faqCategoryOptions], admin: { width: '50%' } },
        { name: 'order', type: 'number', defaultValue: 0, admin: { width: '50%' } },
      ],
    },
  ],
  hooks: revalidateHooks,
}
