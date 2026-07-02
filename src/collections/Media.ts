import type { CollectionConfig } from 'payload'
import path from 'path'
import { fileURLToPath } from 'url'

const dirname = path.dirname(fileURLToPath(import.meta.url))

/**
 * Uploaded images. `alt` is required to keep the site accessible and SEO-friendly.
 * On Hostinger, MEDIA_DIR should point at a persistent path outside the rebuilt app.
 */
export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,
  },
  admin: { group: 'Content' },
  upload: {
    staticDir: process.env.MEDIA_DIR || path.resolve(dirname, '../../public/media'),
    mimeTypes: ['image/*'],
    imageSizes: [
      { name: 'thumbnail', width: 400 },
      { name: 'card', width: 768 },
      { name: 'hero', width: 1920 },
    ],
    focalPoint: true,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: { description: 'Describe the image for screen readers and search engines.' },
    },
    {
      name: 'credit',
      type: 'text',
      admin: { description: 'Optional photo credit / source.' },
    },
  ],
}
