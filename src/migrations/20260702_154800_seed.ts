import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-sqlite'
import { seed } from '../seed'

// Seeds initial content (services, 61 areas, care plans, FAQs, posts, admin user +
// site settings). Runs after the schema migration. Idempotent (uses upserts), so
// it's safe, but as a migration it only runs once on a fresh database.
export async function up({ payload }: MigrateUpArgs): Promise<void> {
  await seed(payload)
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Content seeding is not reversed.
}
