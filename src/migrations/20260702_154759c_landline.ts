import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

// Columns for the landline shown on inside-M25 area pages: the landline itself
// in Site Settings, and a per-location "Inside the M25" flag. Named to sort
// before 20260702_154800_seed, which writes these collections through
// Payload (see CLAUDE.md, gotcha 3). Values are filled in by
// 20261217_090000_landline_inside_m25.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`landline\` text DEFAULT '0208 616 0663';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`landline_e164\` text DEFAULT '+442086160663';`)
  await db.run(sql`ALTER TABLE \`locations\` ADD \`show_landline\` integer DEFAULT false;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`locations\` DROP COLUMN \`show_landline\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`landline_e164\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`landline\`;`)
}
