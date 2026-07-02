import type { CollectionConfig } from 'payload'

/** Customer reviews shown on /reviews and the homepage (with Review structured data). */
export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  access: { read: () => true },
  admin: {
    useAsTitle: 'author',
    defaultColumns: ['author', 'rating', 'location', 'featured'],
    group: 'Content',
  },
  fields: [
    { name: 'author', type: 'text', required: true },
    {
      name: 'location',
      type: 'text',
      admin: { description: 'e.g. "Worcester Park" — adds local credibility.' },
    },
    {
      name: 'rating',
      type: 'number',
      required: true,
      defaultValue: 5,
      min: 1,
      max: 5,
      admin: { position: 'sidebar' },
    },
    { name: 'quote', type: 'textarea', required: true },
    {
      name: 'source',
      type: 'select',
      defaultValue: 'google',
      admin: { position: 'sidebar' },
      options: [
        { label: 'Google', value: 'google' },
        { label: 'Facebook', value: 'facebook' },
        { label: 'Checkatrade', value: 'checkatrade' },
        { label: 'Direct', value: 'direct' },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Show on the homepage.' },
    },
  ],
}
