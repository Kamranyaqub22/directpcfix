import type { CollectionConfig } from 'payload'

/** FAQs rendered on /faqs (with FAQPage structured data) and reused across pages. */
export const FAQs: CollectionConfig = {
  slug: 'faqs',
  access: { read: () => true },
  admin: {
    useAsTitle: 'question',
    defaultColumns: ['question', 'category', 'order'],
    group: 'Content',
  },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'answer', type: 'textarea', required: true },
    {
      name: 'category',
      type: 'select',
      defaultValue: 'general',
      admin: { position: 'sidebar' },
      options: [
        { label: 'General', value: 'general' },
        { label: 'Pricing', value: 'pricing' },
        { label: 'Repairs', value: 'repairs' },
        { label: 'Data & security', value: 'data' },
        { label: 'Booking', value: 'booking' },
      ],
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 100,
      admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
    },
  ],
}
