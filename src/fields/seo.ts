import type { Field } from 'payload'

/**
 * Per-document SEO overrides. When left blank the page falls back to sensible
 * defaults built from the document's own title/summary (handled in the route).
 */
export const seoField: Field = {
  name: 'seo',
  type: 'group',
  label: 'SEO',
  admin: {
    description: 'Optional overrides for search engines and social sharing.',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      label: 'Meta title',
      admin: { description: 'Ideal length ~50–60 characters. Falls back to the page title.' },
    },
    {
      name: 'description',
      type: 'textarea',
      label: 'Meta description',
      admin: { description: 'Ideal length ~150–160 characters.' },
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Social share image',
      admin: { description: 'Used for Open Graph / Twitter cards (1200×630 recommended).' },
    },
    {
      name: 'noindex',
      type: 'checkbox',
      label: 'Hide from search engines',
      defaultValue: false,
    },
  ],
}
