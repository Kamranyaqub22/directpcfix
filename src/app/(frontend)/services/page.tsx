import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getServices, getSiteSettings } from '../../../lib/data'
import { ServiceIcon } from '../../../components/ServiceIcon'
import { Reveal } from '../../../components/Reveal'
import { PageHeader } from '../../../components/PageHeader'
import { CtaBand } from '../../../components/CtaBand'
import { mediaUrl } from '../../../lib/utils'
import { buildMetadata } from '../../../lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Our Services | Computer, Mac & Laptop Repair',
  description:
    'PC & Mac repair, data recovery, virus removal, screen replacement, network setup and business IT support across Worcester Park, Surrey & Central London.',
  path: '/services',
})

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([getServices(), getSiteSettings()])

  return (
    <>
      <PageHeader
        eyebrow="What we fix"
        title="Repairs & IT support, done properly"
        subtitle="From a cracked screen to full business IT support — one trusted local team for everything computer-related. No fix, no fee. No call-out charge."
        crumbs={[{ name: 'Services', path: '/services' }]}
        image="/images/service-computer-laptop-repair.webp"
        imageAlt="Technician repairing a computer"
      />

      <section className="container-page py-16 lg:py-20">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const img = mediaUrl(s.image, 'card') || `/images/service-${s.slug}.webp`
            return (
              <Reveal key={s.id} delay={(i % 3) * 60}>
                <Link
                  href={`/services/${s.slug}`}
                  className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-brand-100">
                    <Image src={img} alt={s.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-xl bg-white/95 text-brand-700 shadow-sm backdrop-blur">
                      <ServiceIcon name={s.icon} className="h-6 w-6" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="text-lg font-semibold text-brand-900">{s.title}</h2>
                    <p className="mt-2 flex-1 text-sm text-ink-600">{s.summary}</p>
                    {s.startingPrice && (
                      <span className="mt-3 text-sm font-semibold text-brand-700">{s.startingPrice}</span>
                    )}
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                      Learn more
                      <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                    </span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </section>

      <CtaBand phone={settings.phone} phoneE164={settings.phoneE164 || ''} />
    </>
  )
}
