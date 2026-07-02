import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getServiceBySlug, getServices, getSiteSettings, getFaqs, getLocations } from '../../../../lib/data'
import { ServiceIcon } from '../../../../components/ServiceIcon'
import { RichText } from '../../../../components/RichText'
import { PageHeader } from '../../../../components/PageHeader'
import { EnquiryForm } from '../../../../components/EnquiryForm'
import { StructuredData } from '../../../../components/StructuredData'
import { faqSchema, serviceSchema } from '../../../../lib/schema'
import { mediaUrl } from '../../../../lib/utils'
import { buildMetadata } from '../../../../lib/seo'

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  try {
    const services = await getServices()
    return services.map((s) => ({ slug: s.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const service = await getServiceBySlug(slug)
  if (!service) return buildMetadata({ title: 'Service not found', path: `/services/${slug}`, noindex: true })
  return buildMetadata({
    title: service.seo?.title || `${service.title} | Direct Pc Fix`,
    description: service.seo?.description || service.summary,
    path: `/services/${service.slug}`,
    image: service.seo?.image,
  })
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params
  const [service, settings, allServices, faqs, locations] = await Promise.all([
    getServiceBySlug(slug),
    getSiteSettings(),
    getServices(),
    getFaqs(),
    getLocations(),
  ])
  if (!service) notFound()

  const related = allServices.filter((s) => s.id !== service.id).slice(0, 4)
  const pageFaqs = faqs.slice(0, 5)
  const areaNames = locations.map((l) => l.name)
  const heroImage = mediaUrl(service.image, 'hero') || `/images/service-${service.slug}.webp`

  return (
    <>
      <StructuredData data={serviceSchema(settings, service, areaNames)} />
      {pageFaqs.length > 0 && <StructuredData data={faqSchema(pageFaqs)} />}
      <PageHeader
        eyebrow={service.startingPrice ?? 'Repair & IT service'}
        title={service.title}
        subtitle={service.summary}
        crumbs={[
          { name: 'Services', path: '/services' },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
        image={heroImage}
        imageAlt={service.title}
      />

      <section className="container-page grid gap-12 py-16 lg:grid-cols-[1.6fr_1fr] lg:py-20">
        <div>
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-700">
            <ServiceIcon name={service.icon} className="h-7 w-7" />
          </span>

          {service.body ? (
            <div className="mt-6">
              <RichText data={service.body} />
            </div>
          ) : (
            <p className="mt-6 text-lg leading-relaxed text-ink-600">{service.summary}</p>
          )}

          {service.bullets && service.bullets.length > 0 && (
            <div className="mt-8 rounded-2xl border border-ink-100 bg-ink-50 p-6">
              <h2 className="text-lg font-semibold text-brand-900">What's included</h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {service.bullets.map((b) => (
                  <li key={b.id ?? b.text} className="flex items-start gap-2.5 text-sm text-ink-700">
                    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-11" /></svg>
                    {b.text}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {related.length > 0 && (
            <div className="mt-12">
              <h2 className="text-lg font-semibold text-brand-900">Related services</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {related.map((r) => (
                  <Link key={r.id} href={`/services/${r.slug}`} className="group flex items-center gap-3 rounded-xl border border-ink-100 bg-white p-4 transition-colors hover:border-brand-200 hover:bg-brand-50">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-50 text-brand-700 group-hover:bg-white">
                      <ServiceIcon name={r.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-sm font-medium text-brand-900">{r.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sticky booking sidebar */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-brand-900">Book this service</h2>
            <p className="mt-1 text-sm text-ink-600">
              Same-day appointments available. No fix, no fee.
            </p>
            <div className="mt-4 space-y-2">
              <Link href={`/book?service=${encodeURIComponent(service.title)}`} className="btn btn-primary w-full text-sm">
                Book a Repair
              </Link>
              <a href={`tel:${settings.phoneE164 || ''}`} className="btn btn-ghost w-full text-sm">
                Call {settings.phone}
              </a>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-brand-950 p-6 text-white">
            <h3 className="font-heading text-base font-semibold text-white">Quick quote</h3>
            <p className="mt-1 text-sm text-brand-100/90">Tell us what's wrong — we'll get back the same working day.</p>
          </div>
          <div className="mt-3">
            <EnquiryForm variant="quote" defaultService={service.title} submitLabel="Get a free quote" />
          </div>
        </aside>
      </section>
    </>
  )
}
