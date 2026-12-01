import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

// Schema changes required by the Payload 3.85.2 -> 3.94.2 security upgrade.
// `payload migrate` runs migration FILES in filename order (index.ts is not
// used), skipping any already recorded in payload_migrations. This file is
// named to sort just before the seed so fresh databases have the column before
// the seed writes users; existing databases have never recorded it, so they
// run it on their next migrate too.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`users\` ADD \`reset_password_requested_at\` text;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`users\` DROP COLUMN \`reset_password_requested_at\`;`)
}
