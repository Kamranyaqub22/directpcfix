import type { CollectionConfig } from 'payload'

/**
 * Care/subscription plans shown on /subscription-plans. Payment is taken OFFLINE
 * (owner calls the customer) — the site only captures a plan request as an Enquiry.
 */
export const SubscriptionPlans: CollectionConfig = {
  slug: 'subscription-plans',
  access: { read: () => true },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'price', 'period', 'order'],
    group: 'Content',
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      type: 'row',
      fields: [
        {
          name: 'price',
          type: 'text',
          required: true,
          admin: { width: '50%', description: 'e.g. "£9.99" or "Contact us".' },
        },
        {
          name: 'period',
          type: 'select',
          defaultValue: 'month',
          admin: { width: '50%' },
          options: [
            { label: 'per month', value: 'month' },
            { label: 'per quarter', value: 'quarter' },
            { label: 'per year', value: 'year' },
            { label: 'one-off', value: 'once' },
          ],
        },
      ],
    },
    {
      name: 'tagline',
      type: 'text',
      admin: { description: 'One-line summary, e.g. "Best for home users".' },
    },
    {
      name: 'features',
      type: 'array',
      required: true,
      admin: { description: 'What’s included in this plan.' },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'highlighted',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Mark as the recommended / most popular plan.' },
    },
    {
      name: 'order',
      type: 'number',
      defaultValue: 100,
      admin: { position: 'sidebar', description: 'Lower numbers appear first.' },
    },
  ],
}
