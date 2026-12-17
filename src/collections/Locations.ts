import type { CollectionConfig } from 'payload'
import { slugField } from '../fields/slug'
import { seoField } from '../fields/seo'

/**
 * A local service-area landing page (e.g. "Computer Repair in Kingston"),
 * rendered at /locations and /locations/[slug]. Core of the local-SEO strategy —
 * each needs UNIQUE local copy, not boilerplate.
 */
export const Locations: CollectionConfig = {
  slug: 'locations',
  access: { read: () => true },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'order'],
    group: 'Content',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
          admin: { width: '60%', description: 'Area name, e.g. "Worcester Park".' },
        },
        {
          name: 'county',
          type: 'text',
          admin: { width: '40%', description: 'e.g. "Surrey" or "London".' },
        },
      ],
    },
    slugField('name'),
    {
      name: 'intro',
      type: 'textarea',
      required: true,
      admin: { description: 'Unique local intro — mention nearby areas, landmarks, response time.' },
    },
    {
      name: 'body',
      type: 'richText',
      admin: { description: 'Locally-specific detail. Keep it genuinely unique per area.' },
    },
    {
      name: 'postcodes',
      type: 'text',
      admin: { description: 'Comma-separated postcodes covered, e.g. "KT4, KT3, SM3".' },
    },
    {
      type: 'row',
      fields: [
        { name: 'lat', type: 'number', admin: { width: '50%', description: 'Latitude (for map).' } },
        { name: 'lng', type: 'number', admin: { width: '50%', description: 'Longitude (for map).' } },
      ],
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 100,
      admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
    },
    {
      name: 'showLandline',
      type: 'checkbox',
      label: 'Inside the M25 — show landline',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description:
          'When ticked, this area page shows the landline (Site Settings → Landline) as its call number instead of the mobile. WhatsApp always uses the mobile.',
      },
    },
    seoField,
  ],
}
