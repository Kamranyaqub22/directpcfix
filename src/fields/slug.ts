import type { Field } from 'payload'

const slugify = (val: string): string =>
  val
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')

/**
 * A URL slug field that auto-generates from a source field (default: `title`)
 * when left blank. Editors can override it manually.
 */
export const slugField = (source = 'title'): Field => ({
  name: 'slug',
  type: 'text',
  index: true,
  unique: true,
  required: true,
  admin: {
    position: 'sidebar',
    description: 'URL-friendly identifier. Leave blank to auto-generate from the title.',
  },
  hooks: {
    beforeValidate: [
      ({ value, data }) => {
        if (typeof value === 'string' && value.length > 0) return slugify(value)
        const fallback = data?.[source]
        if (typeof fallback === 'string' && fallback.length > 0) return slugify(fallback)
        return value
      },
    ],
  },
})
