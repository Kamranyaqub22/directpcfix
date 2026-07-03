import type { CollectionConfig, Where } from 'payload'
import { slugField } from '../fields/slug'
import { seoField } from '../fields/seo'

/** Blog articles rendered at /blog and /blog/[slug] (with Article structured data). */
export const Posts: CollectionConfig = {
  slug: 'posts',
  access: {
    // Published posts are always public. Scheduled posts become public once
    // their publishedAt date has passed — no cron job needed, the query
    // itself checks the clock. Drafts stay private either way.
    read: ({ req }) => {
      if (req.user) return true
      const where: Where = {
        or: [
          { status: { equals: 'published' } },
          { and: [{ status: { equals: 'scheduled' } }, { publishedAt: { less_than_equal: new Date().toISOString() } }] },
        ],
      }
      return where
    },
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'status', 'publishedAt'],
    group: 'Content',
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField(),
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
      admin: { description: 'Short summary shown in listings and used as the meta description fallback.' },
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'body',
      type: 'richText',
      required: true,
    },
    {
      name: 'tags',
      type: 'array',
      admin: { position: 'sidebar' },
      fields: [{ name: 'tag', type: 'text', required: true }],
    },
    {
      name: 'status',
      type: 'select',
      defaultValue: 'draft',
      required: true,
      admin: { position: 'sidebar' },
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Scheduled', value: 'scheduled' },
        { label: 'Published', value: 'published' },
      ],
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayAndTime' },
        description: 'Publish date shown on the article. For "Scheduled" posts, the post goes live automatically once this date/time passes.',
      },
      hooks: {
        beforeChange: [
          ({ value, data }) => {
            if (!value && data?.status === 'published') return new Date()
            return value
          },
        ],
      },
    },
    seoField,
  ],
}
