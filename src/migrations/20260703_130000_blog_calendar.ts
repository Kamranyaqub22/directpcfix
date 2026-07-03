import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-sqlite'
import { scheduledPosts } from '../seed'

// Adds a 20-post blog content calendar, one post every 2 weeks from
// 2026-07-17 to 2027-04-09 (status: 'scheduled'). The Posts collection's
// access control and lib/data.ts queries make each post public automatically
// once its publishedAt date passes — no cron job needed.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  for (const p of scheduledPosts) {
    const existing = await payload.find({ collection: 'posts', where: { slug: { equals: p.slug } }, limit: 1 })
    if (!existing.docs.length) {
      await payload.create({ collection: 'posts', data: p as any })
    }
  }
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Not reversed — removing scheduled content on rollback isn't desirable.
}
