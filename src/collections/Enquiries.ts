import type { CollectionConfig } from 'payload'

/**
 * Form submissions (booking, quote, subscription request, contact). Records are
 * created by the /api/enquiry route, which also emails the business. Read-only in
 * the admin UI — this is an inbox, not something staff author.
 */
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  access: {
    read: ({ req }) => Boolean(req.user),
    // Created programmatically via the API route using Local API (overrideAccess).
    create: () => true,
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'email', 'phone', 'handled', 'createdAt'],
    group: 'Enquiries',
  },
  fields: [
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'contact',
      options: [
        { label: 'Booking', value: 'booking' },
        { label: 'Quote', value: 'quote' },
        { label: 'Subscription request', value: 'subscription' },
        { label: 'Contact', value: 'contact' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, admin: { width: '50%' } },
        { name: 'phone', type: 'text', admin: { width: '50%' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'email', type: 'email', admin: { width: '50%' } },
        { name: 'postcode', type: 'text', admin: { width: '50%', description: 'Customer-supplied postcode.' } },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'device', type: 'text', admin: { width: '50%', description: 'Device / brand (booking).' } },
        { name: 'service', type: 'text', admin: { width: '50%', description: 'Service or plan requested.' } },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'preferredDate',
          type: 'date',
          admin: { width: '50%', date: { pickerAppearance: 'dayOnly' } },
        },
        {
          name: 'preferredTime',
          type: 'select',
          admin: { width: '50%' },
          options: [
            { label: 'Morning (9–12)', value: 'morning' },
            { label: 'Afternoon (12–4)', value: 'afternoon' },
            { label: 'Evening (4–7)', value: 'evening' },
          ],
        },
      ],
    },
    { name: 'message', type: 'textarea' },
    {
      name: 'handled',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar', description: 'Tick once you have followed up.' },
    },
    {
      name: 'meta',
      type: 'group',
      admin: { position: 'sidebar', description: 'Captured automatically.' },
      fields: [
        { name: 'sourcePage', type: 'text' },
        { name: 'userAgent', type: 'text' },
      ],
    },
  ],
}
