import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-sqlite'
import { testimonials } from '../seed'

// Adds the first batch of genuine Google Business Profile reviews (pasted directly
// from the listing, 4.9 average / 12 reviews) and sets SiteSettings.aggregateRating
// to match. Runs after the initial seed migration, which deliberately left
// testimonials empty and aggregateRating null (see seed.ts / CLAUDE.md content
// honesty policy — no fabricated reviews).
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  for (const t of testimonials) {
    const existing = await payload.find({ collection: 'testimonials', where: { author: { equals: t.author } }, limit: 1 })
    if (!existing.docs.length) {
      await payload.create({ collection: 'testimonials', data: t })
    }
  }

  await payload.updateGlobal({
    slug: 'site-settings',
    data: { aggregateRating: { value: 4.9, count: 12 } },
  })
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Not reversed — removing genuine reviews on rollback isn't desirable.
}
