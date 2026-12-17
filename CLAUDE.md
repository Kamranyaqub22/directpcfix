# Direct Pc Fix — project notes for Claude

Business site + CMS for a real computer/Mac/laptop repair company in Worcester
Park, Surrey. Next.js 15 (App Router) + Payload CMS 3 + SQLite. Read this
before re-deriving context — it captures what's built, what's outstanding, and
several non-obvious things learned the hard way in this environment.

## Stack & versions (pinned — do not bump to "latest")

- **Next.js** 16.4.6, React 19.2.9, TypeScript 5.7.3. **Node must be
  `^22.23.5 || ^24.22.3 || >=26.13.1`** — Payload 3.94's own engines range,
  stricter than Next 16's (>=20.9). Set in `package.json` `engines`. A
  Hostinger deploy on Node 20 hung at "Creating an optimized production
  build"; the Hostinger app must be set to Node 22 or 24.
- **Build uses webpack** (`next build --webpack`), not Next 16's default
  Turbopack: Turbopack spawns many worker threads and stalled on
  Hostinger's process-limited managed Node.js build. `next dev` still uses
  Turbopack.
- **Payload CMS** 3.94.2 — every `@payloadcms/*` package and `payload` itself
  are pinned to this exact version in `package.json`. Payload 3.94 only
  supports Next `15.4.x` or `>=16.4.5`; the 15.4 line is unpatched, so Next
  stays on 16.4.x. When bumping Payload: (1) check its `next`/`react` peer
  ranges, (2) run `generate:types` and diff `payload-types.ts` for new
  fields — any new column needs a hand-written migration (see gotcha 3);
  3.94 added `users.reset_password_requested_at`, (3) historically the
  auto-generated route files in `src/app/(payload)/` have also needed
  fixing (commit `6bfaac2`).
- **Security upgrade Dec 2026** (commit "Security: upgrade Next.js 16.4..."):
  `npm audit` went from 28 vulnerable packages (3 critical) to 0.
  `package.json` `overrides` force `happy-dom@21.0.4` (via
  `@lexical/headless`), `esbuild@0.28.2` everywhere (drizzle-kit pins
  ^0.25; Hostinger's scanner flags 0.25.x for a since-withdrawn advisory)
  and `dompurify@3.5.0` (monaco-editor pins 3.4.17). Remove them once
  Payload/lexical/drizzle-kit/monaco ship patched versions. Hostinger's
  scanner also auto-opens "patch vulnerabilities" PRs that bump only some
  Payload packages and skip the lockfile — don't merge those. There is no `lint`
  script: Next 16 removed `next lint`.
- **DB**: SQLite via `@payloadcms/db-sqlite` (libsql driver). File lives at
  project root, `directpcfix.db` (gitignored).
- **Styling**: Tailwind v4 (`@theme` in `globals.css`), custom navy/gold
  design system — see "Design system" below.
- **Images**: self-hosted WebP in `public/images/`, sourced from Pexels
  (free commercial use, no attribution required).

## Commands

```bash
npm run dev              # dev server (schema auto-syncs via Payload `push`)
npm run build            # prebuild hook runs `payload migrate` first, then next build
npm run migrate           # apply pending migrations (schema + seed content)
npm run migrate:create    # generate a new migration (interactive — see gotcha below)
npm run generate:types    # regenerate src/payload-types.ts after any collection/global field change
npm run seed              # DO NOT RELY ON THIS — see gotcha below
```

**Always run `npm run generate:types` after changing any collection or
global field.** TypeScript will fail across every page that reads the
changed field otherwise.

## Environment variables

See `.env.example` for the full annotated list. Key ones:

- `DATABASE_URI` — `file:./directpcfix.db` locally. In production, resolved
  against the **project root** regardless of process cwd (see gotcha below),
  so a relative path is safe.
- `PAYLOAD_SECRET` — dev value is a placeholder; production must use a real
  random secret (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`).
- `SMTP_*` — **Gmail**, business inbox `directpcfix@gmail.com`. Requires a
  Gmail **App Password** (2-Step Verification must be on first) in
  `SMTP_PASS`, not the account password. Until set, enquiry emails are
  logged to console instead of sent — enquiries are still saved to the CMS
  either way (email is a notification, not the source of truth).
- `NEXT_PUBLIC_SITE_URL` — must be the real `https://` production domain in
  prod (not `localhost`). Also feeds `experimental.serverActions.allowedOrigins`
  in `next.config.mjs` so Server Actions aren't rejected behind a reverse proxy.

## Environment gotchas (hard-won — read before debugging deploy issues)

1. **`payload run src/seed.ts` (i.e. `npm run seed`) hangs/exits silently in
   this environment** — `getPayload()` never resolves under the `payload
   run` CLI wrapper here, even though the same config works fine under
   `next dev` or `payload migrate`. Root cause not fully diagnosed (probably
   specific to this sandbox). **Don't use `npm run seed` to bootstrap a
   database.** Use `npm run migrate` instead (see next point) — the seed
   logic is invoked from a migration, not the standalone script.

2. **Production database setup = `npm run migrate`, not seed.** The
   `src/seed.ts` file exports a `seed(payload)` function (no `getPayload`/
   `process.exit` — that's only in the CLI-entry guard at the bottom, run
   only when invoked directly). `src/migrations/20260702_154800_seed.ts`
   calls `seed(payload)` as a **migration**, so `npm run migrate` on a fresh
   database creates the schema *and* populates all content (10 services, 61
   locations, 3 care plans, 8 FAQs, 2 posts, 1 admin user) in one step. This
   is wired into `package.json`'s `prebuild` hook, so plain `npm run build`
   handles it automatically.

3. **Migration order = FILENAME order, not `index.ts` order.** `payload
   migrate` (`readMigrationFiles`) reads `src/migrations/*.ts` sorted by
   filename and ignores `index.ts` (which nothing in the config uses —
   keep it in sync anyway). It runs every file whose name isn't recorded in
   `payload_migrations`, wherever it sorts — so a migration named to sort
   *earlier* still runs on existing databases. Any migration that adds a
   column the seed writes or that Payload reads on user/doc queries must
   sort *before* `20260702_154800_seed`, e.g.
   `20260702_154759b_payload_3_94.ts`. Otherwise fresh databases fail with
   "no such column".
4. **Payload's camelCase→snake_case column naming drops the underscore
   before a bare trailing digit.** `heroHeadingLine1` → `hero_heading_line1`
   (NOT `hero_heading_line_1`). Get this wrong and Payload's dev-mode
   schema `push` will detect a mismatch and prompt an interactive "created
   or renamed?" question that hangs non-interactive shells. If you add a
   field ending in a digit, double-check the actual column name Payload
   expects (trigger `npm run dev` once and watch for the interactive
   prompt, or check `payload-types.ts` isn't enough — inspect the SQL
   Payload's push generates, or just test on a scratch DB first).

5. **Dev mode uses `push` (auto schema sync); production uses committed
   migrations.** `src/payload.config.ts`: `push: process.env.PAYLOAD_DB_PUSH
   === 'true' || process.env.NODE_ENV === 'development'`. This means the
   *local* dev database's schema can drift ahead of what migrations expect
   (push applied a change that has no corresponding migration file yet). If
   you then run `npm run migrate` against that same dev DB, Payload will
   warn "data loss may occur" and prompt for confirmation (blocks
   non-interactive shells). **Don't run `migrate` against a dev-mode DB.**
   Validate migrations against a disposable scratch database instead
   (`DATABASE_URI=file:/tmp/scratch.db npm run migrate`), and let `npm run
   dev` continue to auto-push schema changes to the real local dev DB.

6. **`DATABASE_URI` relative-path resolution is anchored to the project
   root, not `process.cwd()`** (fixed in `payload.config.ts`,
   `resolveDbUrl()`). Without this, a process manager that launches the
   server from a different working directory than the build step used could
   silently read/write a *different, empty* SQLite file at runtime —
   producing "no such table" errors on real user actions (e.g. form
   submission) even though the build succeeded. If `DATABASE_URI` is unset
   or a relative `file:./...` path, it now always resolves against the repo
   root regardless of cwd.

7. **Email sending must never block/mask a successful enquiry save.** In
   `src/lib/actions.ts`, `sendEnquiryEmail()` is wrapped in its own
   try/catch, separate from the `payload.create()` call. Previously a
   thrown SMTP error (bad password, blocked port) would propagate past an
   *already-saved* enquiry and tell the customer their submission failed —
   confusing and wrong. The enquiry in `/admin` → Enquiries is always the
   source of truth; the email is best-effort.

8. **This sandbox occasionally runs under extreme host load** (observed
   load averages of 150–300+, causing `next build`'s Google Fonts fetch to
   retry with `ETIMEDOUT`/`socket hang up` for several minutes before
   webpack compilation even starts). If a build seems stuck, check
   `ps aux` for actual CPU/memory growth on the `next build` process before
   assuming it's hung — it may just be very slow, not broken. A parallel
   `npx tsc --noEmit` (fast, no network) is a good independent sanity check
   while a full build grinds through.

9. **Interactive Payload CLI prompts (`migrate:create`, and `migrate`'s
   "data loss" confirmation) do not reliably accept piped stdin** (`yes ''`,
   `printf '\n'`) in this environment — they may hang or silently exit
   without applying anything. When a schema change is needed, it's more
   reliable to **hand-write the migration file** directly (matching the
   `up`/`down` SQL style of existing migrations in `src/migrations/`) than
   to fight the interactive generator.

## Architecture

```
src/
  app/
    (frontend)/          # public site — route groups, one folder per page
      layout.tsx          # Header, Footer, WhatsAppWidget, mobile sticky call bar
      page.tsx             # homepage
      services/[slug]/     # 10 seeded services
      locations/[slug]/    # 61 seeded areas (London boroughs + Surrey towns)
      blog/[slug]/          # posts (published only)
      subscription-plans/  # "Care Plans" — no prices shown (see below)
      faqs/ reviews/ about/ contact/ book/ privacy/
      sitemap.ts robots.ts (robots.ts lives at src/app/robots.ts — see gotcha)
    (payload)/            # Payload's auto-generated admin + API routes — DO NOT
                            # hand-edit comment says "DO NOT MODIFY" but we HAVE
                            # had to fix these twice for version-drift import
                            # errors (see "Stack & versions" above)
  collections/            # Services, Locations, Posts, FAQs, Testimonials,
                            # SubscriptionPlans, Enquiries, Media, Users
  globals/SiteSettings.ts # single source of truth: NAP, hours, hero copy,
                            # emergency phone, whatsapp number, social links
  fields/                 # slugField(), seoField() — reused across collections
  components/             # Header, Footer, Logo, PageHeader (photo-bg hero),
                            # EnquiryForm, WhatsAppWidget, LocationMap, FaqAccordion,
                            # RichText, ServiceIcon, Stars, StructuredData, CtaBand
  lib/
    data.ts                # cached Payload Local API reads (getServices, getLocations, ...)
    actions.ts              # 'use server' submitEnquiry — saves to Enquiries + emails
    mail.ts                  # nodemailer wrapper, console-logs if SMTP unset
    schema.ts                # JSON-LD builders (LocalBusiness, Service, FAQPage, ...)
    seo.ts utils.ts
  migrations/              # committed, run via `npm run migrate` (see gotchas)
  seed.ts                  # exports seed(payload); NOT meant to be run standalone here
  payload.config.ts
```

- **Note on `robots.ts` location**: it must live at `src/app/robots.ts` (the
  true app root), NOT inside `src/app/(frontend)/`. It 404'd silently when
  placed in the route group — Next didn't register it as a metadata route
  there. `sitemap.ts` works fine either place; `robots.ts` did not.

## Content model status (seeded)

- **Services**: 10 (Computer & Laptop Repair, Mac & Apple Repair, Data
  Recovery, Virus & Malware Removal, Gaming PC Optimisation, Home & Office
  Networks, Windows Support, Screen Replacement, Hardware Upgrades, Business
  IT Support). No prices displayed (see "Pricing policy" below).
- **Locations**: 61 — all 32 London boroughs + City of London, plus Surrey
  towns (Worcester Park, Kingston, Sutton, Wimbledon, New Malden, Cheam,
  Epsom, Ewell, Stoneleigh, Morden, Raynes Park, Motspur Park, Surbiton,
  Tolworth, Chessington, Carshalton, Wallington, Mitcham, Banstead, Esher,
  Cobham, Weybridge, Leatherhead, Ashtead, Dorking, Woking, Guildford,
  Godalming, Farnham). Each has unique intro/body copy, real postcodes,
  lat/lng (used for `LocationMap` embed + LocalBusiness structured data +
  proximity-based "nearby areas" internal linking).
- **Testimonials**: intentionally EMPTY. See "Content honesty policy" below.
- **FAQs**: 9, including one pricing entry: "How much do you charge for
  labour?" → £120/hour (the one deliberate place a price appears sitewide).
- **Care plans (subscription-plans)**: 3 plans, no prices displayed (see below).
- **Blog**: 2 seeded posts.
- **SiteSettings** (global, singleton): business NAP, hours, hero heading
  (now 2 explicit lines: `heroHeadingLine1`/`heroHeadingLine2`), emergency
  mobile (`emergencyPhone`/`emergencyPhoneE164`), WhatsApp number, social
  links, aggregate rating (null until real reviews exist).

## Real business details (do not fabricate alternates)

- Business name: Direct Pc Fix
- Address: 166-168 Central Road, Worcester Park, Surrey, KT4 8HQ
- Mobile (main number for calls, WhatsApp and 24/7 emergency support):
  07776 817770 (`+447776817770`). The old mobile 07405 119098 is retired —
  don't reintroduce it.
- Landline 0208 616 0663 (`+442086160663`) — shown ONLY as the call number on
  area pages for areas inside the M25 (per explicit request, Dec 2026).
  Stored as `SiteSettings.landline`/`landlineE164`; each location has an
  "Inside the M25" checkbox (`showLandline`). On those pages the header,
  footer, mobile "Call now" bar, the page's own Call button, its body text and
  its LocalBusiness `telephone` use the landline (`src/lib/phone.ts`,
  `components/CallLink.tsx`). WhatsApp and the footer's 24/7 emergency line
  always stay on the mobile. 55 areas ticked (all London + Surrey towns
  inside the motorway); outside = Leatherhead, Dorking, Woking, Guildford,
  Godalming, Farnham. Migrations `20260702_154759c_landline` (columns) and
  `20261217_090000_landline_inside_m25` (values).
- Email: directpcfix@gmail.com (business inbox — used sitewide and for
  enquiry delivery; the CMS default and every hardcoded reference were
  migrated off the old `info@directpcfix.co.uk`)
- Hours: Mon–Sat 9am–7pm, Sun closed, "24/7 emergency support" via the
  mobile above
- Brand: monitor + gold checkmark logo (navy gradient tile), tagline "Mac
  and Laptop Repair" (changed from "Computer & Laptop Repair" per explicit
  request — a positioning choice, not accidental)

## Content honesty policy — no fabricated reviews/ratings/pricing

The user was explicit about this; don't reintroduce fake data even if it
"fills out" a page nicely:

- **No placeholder testimonials.** `Testimonials` collection is empty. The
  `/reviews` page and homepage both render a clean empty state instead of
  fake reviews. `SiteSettings.aggregateRating` is null until real Google
  reviews are supplied (paste the text, or give the Google Maps listing
  URL — reviews can't be reliably/legally scraped).
- **No displayed pricing anywhere** except the one FAQ entry ("£120 per
  hour" labour rate). This was an explicit later request — service
  `startingPrice` field still exists on the Services collection (for
  possible future use) but is **not rendered** on `/services`,
  `/services/[slug]`, or in the `Service` JSON-LD `offers` block. Care plan
  prices (`price`/`period` fields) still exist on `SubscriptionPlans` but
  are likewise not rendered on `/subscription-plans` — only name, tagline,
  and feature list show. If pricing display is ever reinstated, do it
  deliberately and confirm with the user first.

## Design system (Tailwind v4, `src/app/(frontend)/globals.css`)

- Brand navy: `--color-brand-*` (50→950), brand gold/accent:
  `--color-gold-*`, neutral: `--color-ink-*`.
- Fonts: Inter (body, `--font-inter`), Sora (headings, `--font-heading`).
- Reusable classes: `.container-page`, `.btn`/`.btn-primary`/`.btn-secondary`/
  `.btn-ghost`, `.card`, `.eyebrow`, `.footer-h`, `.prose-body`.
- `PageHeader` component: navy hero band with an optional background photo
  (left-weighted gradient scrim — tuned for visibility, an earlier version
  was too dark/washed out and was explicitly called out as "not very
  visible" — keep the photo clearly showing through).

## Images

18 self-hosted WebP images in `public/images/` (~1.7MB total), sourced from
Pexels (free commercial license, no attribution needed) and picked by
building labelled contact-sheet montages and reviewing them before
selecting — not auto-picked blind. Naming convention: `service-<slug>.webp`,
`blog-<slug>.webp`, plus one-offs (`hero.webp`, `about.webp`, `locations.webp`,
`contact.webp`, `book.webp`, `care.webp`). CMS-uploaded images always
override these filename-convention fallbacks (`mediaUrl(...) || '/images/...'`
pattern in the page components). `next.config.mjs` needs no `remotePatterns`
for these since they're local files — `next/image` optimizes them directly.

## SEO

- Per-page metadata via `buildMetadata()` in `lib/seo.ts` (canonical, OG,
  Twitter card), falling back to sensible defaults, overridable per-document
  via the `seoField` group (title/description/image/noindex).
- Structured data (`lib/schema.ts`): sitewide `LocalBusiness`/`ComputerRepair`
  (layout.tsx), per-area `LocalBusiness` with `GeoCoordinates` +
  `areaServed` (location pages), `Service` (service pages), `FAQPage`
  (faqs/home/service/location pages), `BreadcrumbList` (via `PageHeader`),
  `Article` (blog posts), `Review`/`AggregateRating` (only once real
  reviews exist).
- `sitemap.ts` covers all static routes + all services/locations/posts,
  degrades gracefully (static routes only) if the DB is empty/unreachable
  at build time. `robots.ts` at the true app root (see gotcha above).

## Outstanding / not yet done (things flagged to the user, awaiting their input)

1. **Real Google reviews** — user asked to pull real reviews; they can't be
   scraped reliably/legally. Waiting on the user to paste review text or
   share their Google Maps listing URL. Once supplied: add to
   `Testimonials` collection (via `/admin` or a seed update) and set
   `SiteSettings.aggregateRating`.
2. **Gmail App Password** — `SMTP_PASS` is blank; emails log to console
   instead of sending until the user generates and adds one.
3. **Admin password** — seeded admin is `admin@directpcfix.co.uk` /
   `ChangeMe123!`. Must be changed after first production login.
4. **Care plan prices** — actual `price` values in `seed.ts`
   (`SubscriptionPlans`) are placeholders (£9.99/£19.99/"From £49") that
   were never confirmed as real by the business owner, and are now hidden
   from display anyway per the pricing policy above — but if pricing
   display is ever reinstated, these numbers need sign-off first.
5. **Hostinger deploy** — architecture requires a VPS (not shared/Cloud
   hosting) because it's a persistent Node server + writable SQLite +
   media uploads, not static files. Deploy flow: point domain at VPS →
   clone repo → `.env` with production values → `npm ci && npm run build`
   (migrations run automatically via `prebuild`) → run via PM2 → Nginx
   reverse proxy + certbot for HTTPS. Full step-by-step was given to the
   user in chat (not committed as a doc — ask if they want a `DEPLOY.md`).

## Verification habits worth repeating

- After any schema/content change, don't just trust `next dev` — run a full
  `npm run build` (or at minimum `npx tsc --noEmit`, which is fast and
  network-independent) before calling something done. Multiple real bugs
  in this project were only caught by production builds (which type-check
  strictly and prerender against the real DB), not by dev mode.
- When verifying page content changes, grepping the generated static HTML
  in `.next/server/app/**/*.html` after a build is faster and more
  reliable than spinning up a dev server and curling it, especially if the
  host machine is under load.
- Test schema/migration changes against a **disposable scratch database**
  (`DATABASE_URI=file:/tmp/x.db`), never against the working local dev DB,
  to avoid the "data loss may occur" interactive prompt and possible
  corruption of local content.
