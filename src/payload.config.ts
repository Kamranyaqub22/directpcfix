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
const projectRoot = path.resolve(dirname, '..')

/**
 * Resolve a `file:` DB URL to an absolute path anchored to the project root
 * (not `process.cwd()`). Without this, a relative DATABASE_URI can point at
 * two different files if the build step and the running server process use
 * different working directories — which silently produces an empty/unmigrated
 * database at runtime (e.g. "no such table" errors on form submission) even
 * though the build succeeded.
 */
function resolveDbUrl(raw: string | undefined): string {
  const value = raw || 'file:./directpcfix.db'
  if (!value.startsWith('file:')) return value
  const filePath = value.slice('file:'.length)
  if (path.isAbsolute(filePath)) return value
  return `file:${path.resolve(projectRoot, filePath)}`
}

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
      url: resolveDbUrl(process.env.DATABASE_URI),
      // Only set for remote libsql:// URLs (e.g. Turso) — local file: URLs ignore it.
      ...(process.env.DATABASE_AUTH_TOKEN ? { authToken: process.env.DATABASE_AUTH_TOKEN } : {}),
    },
    // Dev auto-syncs the schema (push). Production uses committed migrations
    // (`npm run migrate`), so push stays off there.
    push: process.env.PAYLOAD_DB_PUSH === 'true' || process.env.NODE_ENV === 'development',
  }),
  sharp,
})
