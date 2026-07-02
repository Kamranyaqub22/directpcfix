import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

// Adds: 24/7 emergency mobile number fields, and splits the hero heading into
// two explicit lines (controlled 2-line hero, rather than one wrapping string).
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`emergency_phone\` text DEFAULT '07405 119098';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`emergency_phone_e164\` text DEFAULT '+447405119098';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`hero_heading_line1\` text DEFAULT 'Computer problems?';`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`hero_heading_line2\` text DEFAULT 'Consider them fixed.';`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`hero_heading\`;`)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`emergency_phone\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`emergency_phone_e164\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`hero_heading_line1\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` DROP COLUMN \`hero_heading_line2\`;`)
  await db.run(sql`ALTER TABLE \`site_settings\` ADD \`hero_heading\` text DEFAULT 'Computer problems? Consider them fixed.';`)
}
