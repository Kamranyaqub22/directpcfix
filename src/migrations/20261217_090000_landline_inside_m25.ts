import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

// The landline (0208 616 0663) comes back, but only as the call number on
// area pages for areas inside the M25. Everywhere else, and for WhatsApp and
// 24/7 emergencies, the mobile 07776 817770 stays.
//
// Also drops "Worcester Park" from the homepage hero sub-heading.
//
// Which areas count as inside the M25 can be changed later per location in
// /admin → Locations ("Inside the M25 — show landline").

const LANDLINE = '0208 616 0663'
const LANDLINE_E164 = '+442086160663'
const MOBILE = '07776 817770'

// All London boroughs + City/Central London, and the Surrey towns inside the
// motorway. Outside (mobile only): Leatherhead, Dorking, Woking, Guildford,
// Godalming, Farnham.
const INSIDE_M25 = [
  // London
  'barking-and-dagenham', 'barnet', 'bexley', 'brent', 'bromley', 'camden',
  'central-london', 'city-of-london', 'croydon', 'ealing', 'enfield', 'greenwich',
  'hackney', 'hammersmith-and-fulham', 'haringey', 'harrow', 'havering',
  'hillingdon', 'hounslow', 'islington', 'kensington-and-chelsea', 'lambeth',
  'lewisham', 'merton', 'mitcham', 'morden', 'newham', 'raynes-park', 'redbridge',
  'richmond-upon-thames', 'southwark', 'tower-hamlets', 'waltham-forest',
  'wandsworth', 'westminster', 'wimbledon',
  // Surrey / south-west London fringe
  'ashtead', 'banstead', 'carshalton', 'cheam', 'chessington', 'cobham', 'epsom',
  'esher', 'ewell', 'kingston-upon-thames', 'motspur-park', 'new-malden',
  'stoneleigh', 'surbiton', 'sutton', 'tolworth', 'wallington', 'weybridge',
  'worcester-park',
]

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`UPDATE \`site_settings\` SET \`landline\` = ${LANDLINE}, \`landline_e164\` = ${LANDLINE_E164}`)

  for (const slug of INSIDE_M25) {
    await db.run(sql`UPDATE \`locations\` SET \`show_landline\` = 1 WHERE \`slug\` = ${slug}`)
    // The "Call … or book online" line in these pages' text gets the landline too.
    await db.run(
      sql`UPDATE \`locations\` SET \`body\` = REPLACE(\`body\`, ${MOBILE}, ${LANDLINE}) WHERE \`slug\` = ${slug} AND instr(\`body\`, ${MOBILE}) > 0`,
    )
  }

  await db.run(sql`
    UPDATE \`site_settings\`
    SET \`hero_subheading\` = REPLACE(\`hero_subheading\`, 'across Worcester Park, Surrey and Central London', 'across Surrey and Central London')
    WHERE instr(\`hero_subheading\`, 'across Worcester Park, Surrey and Central London') > 0
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`UPDATE \`locations\` SET \`body\` = REPLACE(\`body\`, ${LANDLINE}, ${MOBILE}) WHERE \`show_landline\` = 1`)
  await db.run(sql`UPDATE \`locations\` SET \`show_landline\` = false`)
}
