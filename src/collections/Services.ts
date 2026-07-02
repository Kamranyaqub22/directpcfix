import type { CollectionConfig } from 'payload'
import { slugField } from '../fields/slug'
import { seoField } from '../fields/seo'

/** A repair/IT service, rendered at /services and /services/[slug]. */
export const Services: CollectionConfig = {
  slug: 'services',
  access: { read: () => true },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'featured', 'order'],
    group: 'Content',
  },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'title', type: 'text', required: true, admin: { width: '70%' } },
        {
          name: 'icon',
          type: 'select',
          admin: { width: '30%', description: 'Icon shown on service cards.' },
          defaultValue: 'wrench',
          options: [
            { label: 'Wrench', value: 'wrench' },
            { label: 'Laptop', value: 'laptop' },
            { label: 'Apple / Mac', value: 'apple' },
            { label: 'Hard drive', value: 'drive' },
            { label: 'Shield (security)', value: 'shield' },
            { label: 'Gamepad', value: 'gamepad' },
            { label: 'Wifi / network', value: 'wifi' },
            { label: 'Windows', value: 'windows' },
            { label: 'Screen', value: 'screen' },
            { label: 'CPU / hardware', value: 'cpu' },
            { label: 'Building (business)', value: 'building' },
          ],
        },
      ],
    },
    slugField(),
    {
      name: 'summary',
      type: 'textarea',
      required: true,
      admin: { description: 'Short one–two sentence description used on cards and listings.' },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Hero image for the service detail page.' },
    },
    {
      name: 'body',
      type: 'richText',
      admin: { description: 'Full description shown on the service detail page.' },
    },
    {
      name: 'bullets',
      type: 'array',
      label: 'Key points',
      admin: { description: 'Short "what’s included" bullet points.' },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'startingPrice',
      type: 'text',
      admin: {
        position: 'sidebar',
        description: 'Optional, e.g. "from £49". Leave blank to hide.',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Show prominently on the homepage.' },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 100,
      admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
    },
    seoField,
  ],
}
