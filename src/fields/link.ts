import type { GroupField } from 'payload'

type LinkGroupOptions = {
  name: string
  label?: string
  required?: boolean
}

/** A label + URL pair. URLs may be relative ("/contact"), absolute, tel: or mailto:. */
export const linkGroup = ({ name, label, required = false }: LinkGroupOptions): GroupField => ({
  name,
  label,
  type: 'group',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', required, admin: { width: '50%' } },
        {
          name: 'url',
          type: 'text',
          required,
          admin: { width: '50%', description: 'e.g. /contact, https://…, tel:+91…' },
        },
      ],
    },
  ],
})
