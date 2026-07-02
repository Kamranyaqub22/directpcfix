import type { Metadata } from 'next'
import Link from 'next/link'
import { getPlans, getSiteSettings } from '../../../lib/data'
import { Reveal } from '../../../components/Reveal'
import { PageHeader } from '../../../components/PageHeader'
import { EnquiryForm } from '../../../components/EnquiryForm'
import { buildMetadata } from '../../../lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Care Plans | Ongoing Computer Support',
  description:
    'Affordable monthly care plans for homes and businesses — priority support, remote fixes, health checks and discounted parts. Cancel any time.',
  path: '/subscription-plans',
})

const periodLabel: Record<string, string> = {
  month: '/mo',
  quarter: '/qtr',
  year: '/yr',
  once: '',
}

export default async function CarePlansPage() {
  const [plans, settings] = await Promise.all([getPlans(), getSiteSettings()])

  return (
    <>
      <PageHeader
        eyebrow="Peace of mind, monthly"
        title="Care Plans"
        subtitle="Keep your computers healthy and get priority help when you need it. No lock-in — cancel any time. Payment is arranged directly with us, so there's nothing to pay online."
        crumbs={[{ name: 'Care Plans', path: '/subscription-plans' }]}
        image="/images/care.webp"
        imageAlt="Ongoing computer support and care"
      />

      <section className="container-page py-16 lg:py-20">
        {plans.length > 0 ? (
          <div className="grid items-stretch gap-6 lg:grid-cols-3">
            {plans.map((p, i) => (
              <Reveal key={p.id} delay={i * 70}>
                <div
                  className={`card relative flex h-full flex-col p-7 ${
                    p.highlighted ? 'ring-2 ring-gold-400 shadow-[var(--shadow-lift)]' : ''
                  }`}
                >
                  {p.highlighted && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-400 px-3 py-1 text-xs font-bold text-brand-950">
                      Most popular
                    </span>
                  )}
                  <h2 className="text-lg font-semibold text-brand-900">{p.name}</h2>
                  {p.tagline && <p className="mt-1 text-sm text-ink-500">{p.tagline}</p>}
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-heading text-4xl font-bold text-brand-900">{p.price}</span>
                    <span className="text-sm text-ink-500">{periodLabel[p.period || 'month']}</span>
                  </div>
                  <ul className="mt-6 flex-1 space-y-3">
                    {(p.features ?? []).map((f) => (
                      <li key={f.id ?? f.text} className="flex items-start gap-2.5 text-sm text-ink-700">
                        <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-11" /></svg>
                        {f.text}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#request"
                    className={`btn mt-7 w-full text-sm ${p.highlighted ? 'btn-primary' : 'btn-ghost'}`}
                  >
                    Request {p.name}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="text-center text-ink-500">
            Care plans are being finalised. Please{' '}
            <Link href="/contact" className="font-semibold text-brand-700 underline">get in touch</Link> for details.
          </p>
        )}

        <div id="request" className="mx-auto mt-16 max-w-2xl scroll-mt-24">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-semibold text-brand-900">Request a care plan</h2>
            <p className="mt-2 text-ink-600">
              Tell us which plan suits you and we'll call to set everything up — or call{' '}
              <a href={`tel:${settings.phoneE164 || ''}`} className="font-semibold text-brand-700">{settings.phone}</a>.
            </p>
          </div>
          <EnquiryForm
            variant="subscription"
            services={plans.map((p) => ({ title: p.name, slug: p.name }))}
            submitLabel="Request this plan"
          />
        </div>
      </section>
    </>
  )
}
