import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getSiteSettings, getServices, getTestimonials, getLocations, getFaqs } from '../../lib/data'
import { ServiceIcon } from '../../components/ServiceIcon'
import { Reveal } from '../../components/Reveal'
import { StructuredData } from '../../components/StructuredData'
import { faqSchema } from '../../lib/schema'
import { Stars } from '../../components/Stars'
import { buildMetadata } from '../../lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Direct Pc Fix | Computer, Mac & Laptop Repair in Worcester Park, Surrey',
  description:
    'Fast, friendly PC, Mac & laptop repair across Worcester Park, Surrey & Central London. No fix, no fee. No call-out charge. Call 0208 616 0663.',
  path: '/',
})

export default async function HomePage() {
  const [settings, services, testimonials, locations, faqs] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getTestimonials(true),
    getLocations(),
    getFaqs(),
  ])

  const featured = services.filter((s) => s.featured)
  const shown = (featured.length ? featured : services).slice(0, 6)
  const rating = settings.aggregateRating
  const homeFaqs = faqs.slice(0, 6)

  return (
    <>
      {homeFaqs.length > 0 && <StructuredData data={faqSchema(homeFaqs)} />}

      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-brand-950 text-white">
        <Image src="/images/hero.webp" alt="" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/85 to-brand-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/80 via-transparent to-brand-950/20" />
        <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-brand-700/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-gold-500/10 blur-3xl" />
        <div className="container-page relative grid gap-10 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24">
          <div style={{ animation: 'var(--animate-fade-up)' }}>
            <span className="eyebrow text-gold-400">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
              Worcester Park · Surrey · Central London
            </span>
            <h2 className="mt-4 text-4xl leading-[1.05] text-white sm:text-5xl lg:text-6xl lg:text-nowrap">
              {settings.heroHeadingLine1 || 'Computer problems?'}
              <br />
              {settings.heroHeadingLine2 || 'Consider them fixed.'}
            </h2>
            <p className="mt-5 max-w-xl text-lg text-brand-100/90">
              {settings.heroSubheading ||
                'Professional PC, Mac & laptop repair. No fix, no fee. No call-out charge.'}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/book" className="btn btn-primary">Book a Repair</Link>
              <a href={`tel:${settings.phoneE164 || ''}`} className="btn btn-secondary">
                Call {settings.phone}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-brand-100">
              {(settings.usps ?? []).map((u) => (
                <span key={u.id ?? u.text} className="inline-flex items-center gap-2">
                  <CheckIcon /> {u.text}
                </span>
              ))}
            </div>
          </div>

          {/* Trust card */}
          <Reveal delay={120}>
            <div className="card relative bg-white/95 p-6 text-ink-800 lg:ml-auto lg:max-w-sm">
              {rating?.value ? (
                <div className="flex items-center gap-3 border-b border-ink-100 pb-4">
                  <div className="text-3xl font-bold text-brand-900">{rating.value.toFixed(1)}</div>
                  <div className="min-w-0">
                    <Stars value={rating.value} />
                    <p className="text-xs text-ink-500">
                      Based on {rating.count} local reviews
                    </p>
                  </div>
                </div>
              ) : null}
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex gap-3"><Dot /> <span className="min-w-0">Same-day &amp; next-day appointments</span></li>
                <li className="flex gap-3"><Dot /> <span className="min-w-0">Fixed, honest pricing — quoted up front</span></li>
                <li className="flex gap-3"><Dot /> <span className="min-w-0">Home, office &amp; in-store repairs</span></li>
                <li className="flex gap-3"><Dot /> <span className="min-w-0">Fully qualified, experienced technicians</span></li>
              </ul>
              <Link href="/book" className="btn btn-ghost mt-5 w-full text-sm">
                Book a Repair
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Brand strip */}
        <div className="border-t border-white/10 bg-brand-950/60">
          <div className="container-page flex flex-wrap items-center justify-center gap-x-8 gap-y-2 py-4 text-sm font-medium text-brand-200/80">
            <span className="text-brand-300">We repair all makes:</span>
            {['Apple', 'Dell', 'HP', 'Lenovo', 'Acer', 'Asus', 'Samsung', 'Microsoft'].map((b) => (
              <span key={b}>{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ───────────────────────────────────────── */}
      <section className="container-page py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow">What we fix</span>
          <h2 className="mt-3 text-3xl sm:text-4xl">Repairs &amp; IT support, done properly</h2>
          <p className="mt-4 text-ink-600">
            From a cracked screen to full business IT support — one trusted local team for
            everything computer-related.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((s, i) => (
            <Reveal key={s.id} delay={i * 60}>
              <Link
                href={`/services/${s.slug}`}
                className="card group flex h-full flex-col p-6 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-800 group-hover:text-gold-400">
                  <ServiceIcon name={s.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-brand-900">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm text-ink-600">{s.summary}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                  Learn more
                  <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/services" className="btn btn-ghost">View all services</Link>
        </div>
      </section>

      {/* ── How it works (alternating band) ───────────────── */}
      <section className="bg-ink-50 py-20">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="eyebrow">Simple &amp; stress-free</span>
            <h2 className="mt-3 text-3xl sm:text-4xl">How it works</h2>
            <p className="mt-4 text-ink-600">
              No jargon, no surprises. Just a straightforward path from “it’s broken” to “it’s fixed.”
            </p>
            <ol className="mt-8 space-y-6">
              {[
                ['Tell us what’s wrong', 'Call us or book online in 60 seconds — describe the fault and your device.'],
                ['Free diagnosis & quote', 'We diagnose the problem and give you a clear, fixed price before any work starts.'],
                ['We fix it — fast', 'Most repairs are same-day. At your home, your office, or in our workshop.'],
                ['Pay only when it’s fixed', 'No fix, no fee. No call-out charge. Ever.'],
              ].map(([title, body], i) => (
                <li key={title} className="flex gap-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-800 text-sm font-bold text-gold-400">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-brand-900">{title}</h3>
                    <p className="mt-1 text-sm text-ink-600">{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <Reveal delay={100}>
            <div className="card overflow-hidden">
              <div className="bg-brand-900 p-8 text-white">
                <p className="text-lg font-medium leading-relaxed">
                  “{settings.tagline || 'A company you can trust to turn up on time, repair your PC as quickly as possible, and not charge you the earth.'}”
                </p>
              </div>
              <div className="grid grid-cols-2 divide-x divide-ink-100">
                <Stat big="Same day" small="Most repairs" />
                <Stat big="No Call-Out" small="Charge, ever" />
                <Stat big="No fix" small="No fee" />
                <Stat big="Mon–Sat" small="9am – 7pm" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Testimonials ──────────────────────────────────── */}
      {testimonials.length > 0 && (
        <section className="container-page py-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Trusted locally</span>
            <h2 className="mt-3 text-3xl sm:text-4xl">What our customers say</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 6).map((t, i) => (
              <Reveal key={t.id} delay={i * 60}>
                <figure className="card flex h-full flex-col p-6">
                  <Stars value={t.rating} />
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-700">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-brand-900">
                    {t.author}
                    {t.location ? <span className="font-normal text-ink-500"> · {t.location}</span> : null}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ── Areas ─────────────────────────────────────────── */}
      {locations.length > 0 && (
        <section className="bg-ink-50 py-20">
          <div className="container-page">
            <div className="mx-auto max-w-2xl text-center">
              <span className="eyebrow">Local &amp; on your doorstep</span>
              <h2 className="mt-3 text-3xl sm:text-4xl">Areas we cover</h2>
              <p className="mt-4 text-ink-600">
                {settings.areasServed || 'South West London, Surrey & Central London'} — and everywhere in between.
              </p>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {locations.map((l) => (
                <Link
                  key={l.id}
                  href={`/locations/${l.slug}`}
                  className="rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-brand-800 transition-colors hover:border-brand-300 hover:bg-brand-50"
                >
                  {l.name}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ───────────────────────────────────────────── */}
      <section className="container-page py-20">
        <div className="relative overflow-hidden rounded-3xl bg-brand-900 px-6 py-14 text-center text-white sm:px-12">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold-500/15 blur-2xl" />
          <h2 className="relative text-3xl text-white sm:text-4xl">Ready to get it fixed?</h2>
          <p className="relative mx-auto mt-3 max-w-xl text-brand-100/90">
            Book online in under a minute, or call us now for friendly, no-obligation advice.
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/book" className="btn btn-primary">Book a Repair</Link>
            <a href={`tel:${settings.phoneE164 || ''}`} className="btn btn-ghost border-white/30 text-white hover:bg-white/10">
              {settings.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold-400" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-11" /></svg>
  )
}
function Dot() {
  return <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gold-400" aria-hidden />
}
function Stat({ big, small }: { big: string; small: string }) {
  return (
    <div className="p-5 text-center">
      <div className="font-heading text-xl font-bold text-brand-900">{big}</div>
      <div className="text-xs text-ink-500">{small}</div>
    </div>
  )
}
