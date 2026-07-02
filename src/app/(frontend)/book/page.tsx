import type { Metadata } from 'next'
import { getSiteSettings, getServices } from '../../../lib/data'
import { PageHeader } from '../../../components/PageHeader'
import { EnquiryForm } from '../../../components/EnquiryForm'
import { buildMetadata } from '../../../lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Book a Repair',
  description:
    'Book your PC, Mac or laptop repair online in under a minute. Same-day and next-day appointments across Surrey and Central London. No fix, no fee.',
  path: '/book',
})

const STEPS = [
  ['Tell us what’s wrong', 'Describe the fault and your device below.'],
  ['Free diagnosis & quote', 'We confirm a clear, fixed price before any work starts.'],
  ['We fix it — fast', 'Most repairs are same-day, at home, office or in our workshop.'],
]

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>
}) {
  const [{ service }, settings, services] = await Promise.all([
    searchParams,
    getSiteSettings(),
    getServices(),
  ])

  return (
    <>
      <PageHeader
        eyebrow="Same-day & next-day appointments"
        title="Book a repair"
        subtitle="Fill in a few details and we'll confirm your appointment quickly. Prefer to talk? Call us any time during opening hours."
        crumbs={[{ name: 'Book a Repair', path: '/book' }]}
        image="/images/book.webp"
        imageAlt="Laptop repair in progress"
      />

      <section className="container-page grid gap-10 py-16 lg:grid-cols-[1fr_1.3fr] lg:py-20">
        <div className="space-y-8">
          <ol className="space-y-6">
            {STEPS.map(([title, body], i) => (
              <li key={title} className="flex gap-4">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-800 text-sm font-bold text-gold-400">{i + 1}</span>
                <div>
                  <h2 className="text-base font-semibold text-brand-900">{title}</h2>
                  <p className="mt-1 text-sm text-ink-600">{body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="rounded-2xl bg-brand-950 p-6 text-white">
            <p className="text-sm text-brand-100/90">Prefer to call?</p>
            <a href={`tel:${settings.phoneE164 || ''}`} className="mt-1 block font-heading text-2xl font-bold text-white">
              {settings.phone}
            </a>
            <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
              <span className="rounded-full bg-white/10 px-3 py-1">No Fix, No Fee</span>
              <span className="rounded-full bg-white/10 px-3 py-1">No Call-Out Charge</span>
            </div>
          </div>
        </div>

        <div>
          <EnquiryForm
            variant="booking"
            services={services.map((s) => ({ title: s.title, slug: s.slug }))}
            defaultService={service}
          />
        </div>
      </section>
    </>
  )
}
