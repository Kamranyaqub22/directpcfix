import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-sqlite'
import { morePosts } from '../seed'

// Adds six published blog posts (Dec 2026). Skips any slug that already
// exists, so it's safe on databases where the seed already created them.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  for (const p of morePosts) {
    const existing = await payload.find({ collection: 'posts', where: { slug: { equals: p.slug } }, limit: 1 })
    if (!existing.docs.length) {
      await payload.create({ collection: 'posts', data: p as any })
    }
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Not reversed — removing published content on rollback isn't desirable.
}
