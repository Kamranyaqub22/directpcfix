import type { Metadata } from 'next'
import Link from 'next/link'
import { getSiteSettings, getServices } from '../../../lib/data'
import { PageHeader } from '../../../components/PageHeader'
import { CtaBand } from '../../../components/CtaBand'
import { Reveal } from '../../../components/Reveal'
import { buildMetadata } from '../../../lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'About Us | Your Local Computer Repair Team',
  description:
    'Direct Pc Fix is a trusted, friendly computer repair company based in Worcester Park, serving Surrey and Central London. No fix, no fee. No call-out charge.',
  path: '/about',
})

const VALUES = [
  ['Honest & upfront', 'Clear, fixed prices quoted before any work begins — no surprises, no jargon.'],
  ['No fix, no fee', "If we can't fix it, you don't pay for the labour. Simple as that."],
  ['Genuinely local', 'Based in Worcester Park and on your doorstep across Surrey and Central London.'],
  ['Qualified & experienced', 'Fully trained technicians who treat your devices — and your data — with care.'],
]

export default async function AboutPage() {
  const [settings, services] = await Promise.all([getSiteSettings(), getServices()])

  return (
    <>
      <PageHeader
        eyebrow="About Direct Pc Fix"
        title="Your friendly local computer repair team"
        subtitle={settings.tagline || 'A company you can trust to turn up on time, repair your PC as quickly as possible, and not charge you the earth.'}
        crumbs={[{ name: 'About', path: '/about' }]}
        image="/images/about.webp"
        imageAlt="Our technician repairing a device in the workshop"
      />

      <section className="container-page grid gap-12 py-16 lg:grid-cols-[1.4fr_1fr] lg:py-20">
        <div className="prose-body max-w-none text-lg text-ink-700">
          <p>
            Direct Pc Fix is a local computer repair business based on Central Road in Worcester Park.
            We help homes and businesses across Surrey and Central London get their PCs, Macs and laptops
            working again — quickly, affordably and without the jargon.
          </p>
          <p>
            Whether it's a laptop that won't start, a virus you can't shift, precious photos on a failed
            hard drive, or a whole office network to set up, we've seen it before and we'll get it sorted.
            Most repairs are completed the same or next day, at your home, your office, or in our workshop.
          </p>
          <p>
            We believe good service should be straightforward: turn up when we say we will, explain things
            clearly, quote a fair fixed price up front, and stand behind our work. That's why we offer
            <strong> no fix, no fee</strong> and <strong>never charge a call-out fee</strong>.
          </p>
        </div>

        <aside className="space-y-4">
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-brand-900">Visit or call us</h2>
            <ul className="mt-4 space-y-3 text-sm text-ink-700">
              <li>
                <span className="block font-medium text-brand-900">Workshop</span>
                {settings.street}, {settings.locality}, {settings.region} {settings.postalCode}
              </li>
              <li>
                <span className="block font-medium text-brand-900">Phone</span>
                <a href={`tel:${settings.phoneE164 || ''}`} className="text-brand-700 hover:underline">{settings.phone}</a>
              </li>
              <li>
                <span className="block font-medium text-brand-900">Hours</span>
                {(settings.hours ?? []).map((h) => (h.closed ? `${h.day}: Closed` : `${h.day}: ${h.open}–${h.close}`)).join(' · ')}
              </li>
            </ul>
            <Link href="/contact" className="btn btn-ghost mt-5 w-full text-sm">Get in touch</Link>
          </div>
        </aside>
      </section>

      <section className="bg-ink-50 py-16 lg:py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow">Why choose us</span>
            <h2 className="mt-3 text-3xl">What we stand for</h2>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(([title, body], i) => (
              <Reveal key={title} delay={i * 60}>
                <div className="card h-full p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-800 text-sm font-bold text-gold-400">{i + 1}</span>
                  <h3 className="mt-4 text-base font-semibold text-brand-900">{title}</h3>
                  <p className="mt-2 text-sm text-ink-600">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/services" className="btn btn-ghost">
              Explore our {services.length} services
            </Link>
          </div>
        </div>
      </section>

      <CtaBand phone={settings.phone} phoneE164={settings.phoneE164 || ''} />
    </>
  )
}
