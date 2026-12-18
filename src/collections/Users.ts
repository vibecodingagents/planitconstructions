import type { CollectionConfig } from 'payload'

import { isAdmin, isAdminField, isAdminOrSelf, isAdminRequest } from '@/access'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'role'],
    group: 'Admin',
    hidden: ({ user }) => user?.role !== 'admin',
  },
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: isAdmin,
    read: isAdminOrSelf,
    update: isAdminOrSelf,
    delete: isAdmin,
  },
  fields: [
    { name: 'name', type: 'text' },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      access: { create: isAdminField, update: isAdminField },
      admin: { description: 'Editors manage content. Only Admins manage users, leads and site settings.' },
    },
  ],
  hooks: {
    beforeChange: [
      // The very first account (created from the /admin welcome screen) is always an Admin.
      async ({ data, operation, req }) => {
        if (operation !== 'create' || isAdminRequest(req)) return data
        const { totalDocs } = await req.payload.count({ collection: 'users', req })
        return totalDocs === 0 ? { ...data, role: 'admin' } : data
      },
    ],
  },
}
