import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Services } from './collections/Services'
import { Locations } from './collections/Locations'
import { SubscriptionPlans } from './collections/SubscriptionPlans'
import { FAQs } from './collections/FAQs'
import { Posts } from './collections/Posts'
import { Testimonials } from './collections/Testimonials'
import { Enquiries } from './collections/Enquiries'
import { SiteSettings } from './globals/SiteSettings'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: {
      titleSuffix: '· Direct Pc Fix CMS',
    },
  },
  editor: lexicalEditor(),
  collections: [
    Users,
    Media,
    Services,
    Locations,
    SubscriptionPlans,
    FAQs,
    Posts,
    Testimonials,
    Enquiries,
  ],
  globals: [SiteSettings],
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URI || 'file:./directpcfix.db',
    },
    // Dev auto-syncs the schema (push). Production uses committed migrations
    // (`npm run migrate`), so push stays off there.
    push: process.env.PAYLOAD_DB_PUSH === 'true' || process.env.NODE_ENV === 'development',
  }),
  sharp,
})
