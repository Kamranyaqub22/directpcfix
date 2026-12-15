import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

// The business moved to a single mobile number, 07776 817770, for calls,
// WhatsApp and 24/7 emergency support. It replaces both the old landline
// (0208 616 0663) and the old emergency/WhatsApp mobile (07405 119098).
//
// Fresh databases already get the new number from seed.ts; this updates
// databases seeded earlier: the site settings plus every place the old
// numbers appear in stored content (location pages, FAQs, blog posts).
// Customer enquiries are deliberately left untouched.

const NEW_DISPLAY = '07776 817770'
const NEW_E164 = '+447776817770'

// Whole sentences that would read oddly once both numbers are the same.
const sentenceFixes: [string, string][] = [
  [
    'Call us on 0208 616 0663; for urgent cases our emergency line is 07405 119098.',
    `Call us on ${NEW_DISPLAY} — it’s also our 24/7 emergency line for urgent cases.`,
  ],
]

const numberFixes: [string, string][] = [
  ['+442086160663', NEW_E164],
  ['+447405119098', NEW_E164],
  ['0208 616 0663', NEW_DISPLAY],
  ['07405 119098', NEW_DISPLAY],
]

const contentColumns: [string, string][] = [
  ['locations', 'body'],
  ['locations', 'intro'],
  ['faqs', 'answer'],
  ['posts', 'body'],
  ['posts', 'excerpt'],
  ['services', 'body'],
  ['services', 'summary'],
  ['subscription_plans', 'tagline'],
  ['locations', 'seo_description'],
  ['posts', 'seo_description'],
  ['services', 'seo_description'],
]

export async function up({ db }: MigrateUpArgs): Promise<void> {
  // Only touch columns that exist, so this is safe on any schema version.
  const existing = new Set<string>()
  for (const [table] of contentColumns) {
    const cols = (await db.all(sql.raw(`PRAGMA table_info("${table}")`))) as { name: string }[]
    for (const c of cols) existing.add(`${table}.${c.name}`)
  }

  for (const [table, column] of contentColumns) {
    if (!existing.has(`${table}.${column}`)) continue
    for (const [from, to] of [...sentenceFixes, ...numberFixes]) {
      await db.run(
        sql`UPDATE ${sql.identifier(table)} SET ${sql.identifier(column)} = REPLACE(${sql.identifier(column)}, ${from}, ${to}) WHERE instr(${sql.identifier(column)}, ${from}) > 0`,
      )
    }
  }

  await db.run(sql`
    UPDATE \`site_settings\` SET
      \`phone\` = ${NEW_DISPLAY},
      \`phone_e164\` = ${NEW_E164},
      \`whatsapp\` = ${NEW_E164},
      \`emergency_phone\` = ${NEW_DISPLAY},
      \`emergency_phone_e164\` = ${NEW_E164}
  `)
}

export async function down(_args: MigrateDownArgs): Promise<void> {
  // Not reversible: after this migration the old numbers can't be told apart.
}
