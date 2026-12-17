import type { GlobalConfig } from 'payload'

/**
 * Single source of truth for business-wide details (NAP, hours, socials, homepage
 * hero copy). Rendered in the header/footer, contact page, and LocalBusiness schema.
 */
export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  access: { read: () => true },
  admin: { group: 'Settings' },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Business',
          fields: [
            { name: 'businessName', type: 'text', required: true, defaultValue: 'Direct Pc Fix' },
            { name: 'tagline', type: 'text', defaultValue: 'Fast, friendly computer & laptop repair you can trust' },
            {
              name: 'phone',
              type: 'text',
              required: true,
              defaultValue: '07776 817770',
              admin: { description: 'Display format, e.g. "07776 817770".' },
            },
            {
              name: 'phoneE164',
              type: 'text',
              defaultValue: '+447776817770',
              admin: { description: 'Dialable format for click-to-call links, e.g. "+447776817770".' },
            },
            {
              name: 'landline',
              type: 'text',
              defaultValue: '0208 616 0663',
              admin: {
                description:
                  'Landline, shown ONLY as the call number on area pages marked "Inside the M25" (Locations). Everywhere else uses the phone above.',
              },
            },
            {
              name: 'landlineE164',
              type: 'text',
              defaultValue: '+442086160663',
              admin: { description: 'Dialable format of the landline, e.g. "+442086160663".' },
            },
            { name: 'email', type: 'email', required: true, defaultValue: 'directpcfix@gmail.com' },
            {
              name: 'whatsapp',
              type: 'text',
              defaultValue: '+447776817770',
              admin: { description: 'WhatsApp number in E.164 (used by the floating WhatsApp button), e.g. "+447776817770".' },
            },
          ],
        },
        {
          label: 'Address',
          fields: [
            { name: 'street', type: 'text', defaultValue: '166-168 Central Road' },
            { name: 'locality', type: 'text', defaultValue: 'Worcester Park' },
            { name: 'region', type: 'text', defaultValue: 'Surrey' },
            { name: 'postalCode', type: 'text', defaultValue: 'KT4 8HQ' },
            { name: 'country', type: 'text', defaultValue: 'GB' },
            {
              type: 'row',
              fields: [
                { name: 'lat', type: 'number', admin: { width: '50%' } },
                { name: 'lng', type: 'number', admin: { width: '50%' } },
              ],
            },
            {
              name: 'areasServed',
              type: 'text',
              defaultValue: 'South West London, Surrey & Central London',
              admin: { description: 'Short summary of coverage.' },
            },
          ],
        },
        {
          label: 'Hours',
          fields: [
            {
              name: 'hours',
              type: 'array',
              admin: { description: 'Opening hours by day.' },
              defaultValue: [
                { day: 'Mon–Sat', open: '09:00', close: '19:00', closed: false },
                { day: 'Sun', open: '', close: '', closed: true },
              ],
              fields: [
                { name: 'day', type: 'text', required: true },
                {
                  type: 'row',
                  fields: [
                    { name: 'open', type: 'text', admin: { width: '33%' } },
                    { name: 'close', type: 'text', admin: { width: '33%' } },
                    { name: 'closed', type: 'checkbox', admin: { width: '33%' } },
                  ],
                },
              ],
            },
            {
              name: 'hoursNote',
              type: 'text',
              defaultValue: '24/7 emergency support',
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'emergencyPhone',
                  type: 'text',
                  defaultValue: '07776 817770',
                  admin: { width: '50%', description: 'Display format for the 24/7 emergency mobile number.' },
                },
                {
                  name: 'emergencyPhoneE164',
                  type: 'text',
                  defaultValue: '+447776817770',
                  admin: { width: '50%', description: 'Dialable format, e.g. "+447776817770".' },
                },
              ],
            },
          ],
        },
        {
          label: 'Hero & USPs',
          fields: [
            {
              name: 'heroHeadingLine1',
              type: 'text',
              label: 'Hero heading — line 1',
              defaultValue: 'Computer problems?',
              admin: { description: 'Displayed as exactly 2 lines — keep each line short.' },
            },
            {
              name: 'heroHeadingLine2',
              type: 'text',
              label: 'Hero heading — line 2',
              defaultValue: 'Consider them fixed.',
            },
            {
              name: 'heroSubheading',
              type: 'textarea',
              defaultValue:
                'Professional PC, Mac & laptop repair across Surrey and Central London. No fix, no fee. No call-out charge.',
            },
            { name: 'heroImage', type: 'upload', relationTo: 'media' },
            {
              name: 'usps',
              type: 'array',
              label: 'Trust badges / USPs',
              defaultValue: [
                { text: 'No Fix, No Fee' },
                { text: 'No Call-Out Charge' },
                { text: 'Qualified Technicians' },
                { text: 'Same-Day Service' },
              ],
              fields: [{ name: 'text', type: 'text', required: true }],
            },
          ],
        },
        {
          label: 'Social & Tracking',
          fields: [
            { name: 'facebook', type: 'text' },
            { name: 'instagram', type: 'text' },
            { name: 'x', type: 'text', label: 'X / Twitter' },
            { name: 'googleBusinessUrl', type: 'text', label: 'Google Business Profile URL' },
            {
              name: 'aggregateRating',
              type: 'group',
              admin: { description: 'Shown as review stars + used in structured data.' },
              fields: [
                { name: 'value', type: 'number', admin: { description: 'e.g. 4.9' } },
                { name: 'count', type: 'number', admin: { description: 'Number of reviews.' } },
              ],
            },
          ],
        },
      ],
    },
  ],
}
