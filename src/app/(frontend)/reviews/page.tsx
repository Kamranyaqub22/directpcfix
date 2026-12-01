import type { Metadata } from 'next'
import Link from 'next/link'
import { getTestimonials, getSiteSettings } from '../../../lib/data'
import { Reveal } from '../../../components/Reveal'
import { Stars } from '../../../components/Stars'
import { PageHeader } from '../../../components/PageHeader'
import { CtaBand } from '../../../components/CtaBand'
import { StructuredData } from '../../../components/StructuredData'
import { reviewsSchema } from '../../../lib/schema'
import { buildMetadata } from '../../../lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Customer Reviews',
  description:
    'Read what local customers say about Direct Pc Fix — honest, friendly and reliable computer repair across Worcester Park, Surrey & Central London.',
  path: '/reviews',
})

const SOURCE_LABELS: Record<string, string> = {
  google: 'Google',
  facebook: 'Facebook',
  checkatrade: 'Checkatrade',
  direct: 'Verified customer',
}

export default async function ReviewsPage() {
  const [testimonials, settings] = await Promise.all([getTestimonials(), getSiteSettings()])
  const rating = settings.aggregateRating

  return (
    <>
      {testimonials.length > 0 && (
        <StructuredData data={reviewsSchema(settings.businessName || 'Direct Pc Fix', testimonials)} />
      )}
      <PageHeader
        eyebrow="Trusted locally"
        title="What our customers say"
        subtitle="We're proud of our reputation for honest, friendly and reliable service. Here's what local people think."
        crumbs={[{ name: 'Reviews', path: '/reviews' }]}
        image="/images/reviews.webp"
        imageAlt="Trusted local computer repair"
      />

      <section className="container-page py-16 lg:py-20">
        {rating?.value ? (
          <div className="mx-auto mb-12 flex max-w-md flex-col items-center gap-2 rounded-2xl border border-ink-100 bg-white p-8 text-center shadow-[var(--shadow-card)]">
            <div className="font-heading text-5xl font-bold text-brand-900">{rating.value.toFixed(1)}</div>
            <Stars value={rating.value} className="[&_svg]:h-6 [&_svg]:w-6" />
            <p className="text-sm text-ink-500">Based on {rating.count} customer reviews</p>
            {settings.googleBusinessUrl && (
              <a href={settings.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="mt-2 text-sm font-semibold text-brand-700 hover:underline">
                Read our reviews on Google →
              </a>
            )}
          </div>
        ) : null}

        {testimonials.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.id} delay={(i % 3) * 60}>
                <figure className="card flex h-full flex-col p-6">
                  <Stars value={t.rating} />
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-700">"{t.quote}"</blockquote>
                  <figcaption className="mt-4 flex items-center justify-between">
                    <span className="text-sm font-semibold text-brand-900">
                      {t.author}
                      {t.location ? <span className="font-normal text-ink-500"> · {t.location}</span> : null}
                    </span>
                    {t.source && (
                      <span className="text-xs font-medium text-ink-400">{SOURCE_LABELS[t.source] || t.source}</span>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-ink-200 bg-ink-50 p-10 text-center">
            <p className="text-ink-600">
              We're gathering our latest customer reviews. In the meantime,{' '}
              {settings.googleBusinessUrl ? (
                <a href={settings.googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-700 underline">see us on Google</a>
              ) : (
                <Link href="/contact" className="font-semibold text-brand-700 underline">get in touch</Link>
              )}
              .
            </p>
          </div>
        )}
      </section>

      <CtaBand phone={settings.phone} phoneE164={settings.phoneE164 || ''} />
    </>
  )
}
