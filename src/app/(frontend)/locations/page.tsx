import type { Metadata } from 'next'
import Link from 'next/link'
import { getLocations, getSiteSettings } from '../../../lib/data'
import { Reveal } from '../../../components/Reveal'
import { PageHeader } from '../../../components/PageHeader'
import { CtaBand } from '../../../components/CtaBand'
import { tokens } from '../../../lib/utils'
import { buildMetadata } from '../../../lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Areas We Cover | Local Computer Repair',
  description:
    'On-site and workshop computer repair across Worcester Park, Kingston, Sutton, Wimbledon, New Malden and Central London. No call-out charge.',
  path: '/locations',
})

export default async function LocationsPage() {
  const [locations, settings] = await Promise.all([getLocations(), getSiteSettings()])

  return (
    <>
      <PageHeader
        eyebrow="Local & on your doorstep"
        title="Areas we cover"
        subtitle={`${settings.areasServed || 'South West London, Surrey & Central London'} — same-day, on-site or in our Worcester Park workshop.`}
        crumbs={[{ name: 'Areas We Cover', path: '/locations' }]}
        image="/images/locations.webp"
        imageAlt="Local computer repair at home and in the office"
      />

      <section className="container-page py-16 lg:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((l, i) => (
            <Reveal key={l.id} delay={(i % 3) * 60}>
              <Link
                href={`/locations/${l.slug}`}
                className="card group flex h-full flex-col p-6 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-brand-900">{l.name}</h2>
                  {l.county && (
                    <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700">{l.county}</span>
                  )}
                </div>
                <p className="mt-2 flex-1 text-sm text-ink-600">{l.intro}</p>
                {l.postcodes && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {tokens(l.postcodes).map((pc) => (
                      <span key={pc} className="rounded border border-ink-200 px-1.5 py-0.5 text-xs font-medium text-ink-500">{pc}</span>
                    ))}
                  </div>
                )}
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                  Repair in {l.name}
                  <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand phone={settings.phone} phoneE164={settings.phoneE164 || ''} />
    </>
  )
}
