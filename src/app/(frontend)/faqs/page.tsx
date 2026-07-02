import type { Metadata } from 'next'
import { getFaqs, getSiteSettings } from '../../../lib/data'
import { PageHeader } from '../../../components/PageHeader'
import { CtaBand } from '../../../components/CtaBand'
import { FaqAccordion } from '../../../components/FaqAccordion'
import { StructuredData } from '../../../components/StructuredData'
import { faqSchema } from '../../../lib/schema'
import { buildMetadata } from '../../../lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Frequently Asked Questions',
  description:
    'Answers to common questions about our computer repair service — no fix no fee, call-out charges, turnaround times, data recovery and how to book.',
  path: '/faqs',
})

const CATEGORY_LABELS: Record<string, string> = {
  general: 'General',
  pricing: 'Pricing',
  repairs: 'Repairs',
  data: 'Data & security',
  booking: 'Booking',
}

export default async function FaqsPage() {
  const [faqs, settings] = await Promise.all([getFaqs(), getSiteSettings()])

  // Group by category, preserving order.
  const groups = new Map<string, typeof faqs>()
  for (const f of faqs) {
    const key = f.category || 'general'
    if (!groups.has(key)) groups.set(key, [])
    groups.get(key)!.push(f)
  }

  return (
    <>
      {faqs.length > 0 && <StructuredData data={faqSchema(faqs)} />}
      <PageHeader
        eyebrow="Good to know"
        title="Frequently asked questions"
        subtitle="Everything you might want to know before you get in touch. Still stuck? Just call us — we're happy to help."
        crumbs={[{ name: 'FAQs', path: '/faqs' }]}
        image="/images/service-data-recovery.webp"
        imageAlt="Computer repair questions answered"
      />

      <section className="container-page py-16 lg:py-20">
        {faqs.length > 0 ? (
          <div className="space-y-12">
            {[...groups.entries()].map(([category, items]) => (
              <div key={category}>
                <h2 className="mx-auto mb-5 max-w-3xl text-sm font-bold uppercase tracking-wide text-brand-600">
                  {CATEGORY_LABELS[category] || category}
                </h2>
                <FaqAccordion faqs={items} />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-ink-500">No FAQs published yet.</p>
        )}
      </section>

      <CtaBand
        phone={settings.phone}
        phoneE164={settings.phoneE164 || ''}
        heading="Still have a question?"
        text="Give us a call or drop us a message — we'll get back to you the same working day."
      />
    </>
  )
}
