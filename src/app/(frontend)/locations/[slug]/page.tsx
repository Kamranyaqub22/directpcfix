import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getLocationBySlug, getLocations, getServices, getSiteSettings, getFaqs } from '../../../../lib/data'
import { ServiceIcon } from '../../../../components/ServiceIcon'
import { RichText } from '../../../../components/RichText'
import { PageHeader } from '../../../../components/PageHeader'
import { EnquiryForm } from '../../../../components/EnquiryForm'
import { FaqAccordion } from '../../../../components/FaqAccordion'
import { LocationMap } from '../../../../components/LocationMap'
import { StructuredData } from '../../../../components/StructuredData'
import { areaBusinessSchema, faqSchema } from '../../../../lib/schema'
import { callNumberForLocation } from '../../../../lib/phone'
import { tokens } from '../../../../lib/utils'
import { buildMetadata } from '../../../../lib/seo'
import type { Location } from '../../../../payload-types'

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  try {
    const locations = await getLocations()
    return locations.map((l) => ({ slug: l.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const location = await getLocationBySlug(slug)
  if (!location) return buildMetadata({ title: 'Area not found', path: `/locations/${slug}`, noindex: true })
  return buildMetadata({
    title: location.seo?.title || `Computer Repair in ${location.name} | Direct Pc Fix`,
    description: location.seo?.description || location.intro,
    path: `/locations/${location.slug}`,
    image: location.seo?.image,
  })
}

/** Rank other areas by rough geographic proximity for internal linking. */
function nearbyAreas(current: Location, all: Location[], limit = 6): Location[] {
  const withCoords = all.filter((l) => l.id !== current.id)
  if (current.lat == null || current.lng == null) return withCoords.slice(0, limit)
  return withCoords
    .map((l) => {
      const d =
        l.lat != null && l.lng != null
          ? (l.lat - current.lat!) ** 2 + (l.lng - current.lng!) ** 2
          : Number.POSITIVE_INFINITY
      return { l, d }
    })
    .sort((a, b) => a.d - b.d)
    .slice(0, limit)
    .map((x) => x.l)
}

export default async function LocationDetailPage({ params }: Params) {
  const { slug } = await params
  const [location, settings, services, allLocations, faqs] = await Promise.all([
    getLocationBySlug(slug),
    getSiteSettings(),
    getServices(),
    getLocations(),
    getFaqs(),
  ])
  if (!location) notFound()

  const topServices = services.slice(0, 6)
  const nearby = nearbyAreas(location, allLocations)
  const localFaqs = faqs.slice(0, 5)
  const callNumber = callNumberForLocation(location, settings)

  return (
    <>
      <StructuredData data={areaBusinessSchema(settings, location)} />
      {localFaqs.length > 0 && <StructuredData data={faqSchema(localFaqs)} />}

      <PageHeader
        eyebrow={`${location.county ? `${location.county} · ` : ''}Local computer repair`}
        title={`Computer Repair in ${location.name}`}
        subtitle={location.intro}
        crumbs={[
          { name: 'Areas We Cover', path: '/locations' },
          { name: location.name, path: `/locations/${location.slug}` },
        ]}
        image="/images/locations.webp"
        imageAlt={`Computer repair in ${location.name}`}
      />

      <section className="container-page grid gap-12 py-16 lg:grid-cols-[1.6fr_1fr] lg:py-20">
        <div>
          {location.postcodes && (
            <div className="mb-8 rounded-2xl border border-ink-100 bg-ink-50 p-5">
              <p className="text-sm font-semibold text-brand-900">Postcodes we cover here</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {tokens(location.postcodes).map((pc) => (
                  <span key={pc} className="rounded-lg bg-white px-3 py-1 text-sm font-medium text-brand-700 shadow-sm">{pc}</span>
                ))}
              </div>
            </div>
          )}

          {location.body ? (
            <RichText data={location.body} />
          ) : (
            <p className="text-lg leading-relaxed text-ink-600">{location.intro}</p>
          )}

          <h2 className="mt-12 text-xl font-semibold text-brand-900">
            What we fix in {location.name}
          </h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {topServices.map((s) => (
              <Link key={s.id} href={`/services/${s.slug}`} className="group flex items-center gap-3 rounded-xl border border-ink-100 bg-white p-4 transition-colors hover:border-brand-200 hover:bg-brand-50">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-700 group-hover:bg-white">
                  <ServiceIcon name={s.icon} className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium text-brand-900">{s.title}</span>
              </Link>
            ))}
          </div>

          <LocationMap lat={location.lat} lng={location.lng} name={location.name} />

          {localFaqs.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-semibold text-brand-900">Common questions</h2>
              <div className="mt-5">
                <FaqAccordion faqs={localFaqs} />
              </div>
            </div>
          )}

          {nearby.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-semibold text-brand-900">Areas near {location.name} we also cover</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {nearby.map((n) => (
                  <Link
                    key={n.id}
                    href={`/locations/${n.slug}`}
                    className="rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-brand-800 transition-colors hover:border-brand-300 hover:bg-brand-50"
                  >
                    Computer repair in {n.name}
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-brand-900">Book in {location.name}</h2>
            <p className="mt-1 text-sm text-ink-600">Same-day & next-day appointments. No call-out charge.</p>
            <div className="mt-4 space-y-2">
              <Link href="/book" className="btn btn-primary w-full text-sm">Book a Repair</Link>
              <a href={`tel:${callNumber.e164}`} className="btn btn-ghost w-full text-sm">Call {callNumber.display}</a>
            </div>
          </div>
          <div className="mt-6">
            <EnquiryForm variant="quote" services={services.map((s) => ({ title: s.title, slug: s.slug }))} submitLabel="Request a callback" />
          </div>
        </aside>
      </section>
    </>
  )
}
