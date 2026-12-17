import Link from 'next/link'
import { Logo } from './Logo'
import { CallLink } from './CallLink'
import type { CallNumbers } from '../lib/phone'
import type { SiteSetting, Service, Location } from '../payload-types'

export function Footer({
  settings,
  services,
  locations,
  callNumbers,
}: {
  settings: SiteSetting
  services: Service[]
  locations: Location[]
  callNumbers: CallNumbers
}) {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-24 bg-brand-950 text-brand-100">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo variant="light" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-200/90">
            {settings.tagline ||
              'Fast, friendly PC, Mac & laptop repair across Worcester Park, Surrey and Central London.'}
          </p>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full bg-white/10 px-3 py-1">No Fix, No Fee</span>
            <span className="rounded-full bg-white/10 px-3 py-1">No Call-Out Charge</span>
          </div>
        </div>

        <div>
          <h4 className="footer-h">Services</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {services.slice(0, 6).map((s) => (
              <li key={s.id}>
                <Link href={`/services/${s.slug}`} className="text-brand-200 hover:text-white">
                  {s.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="font-semibold text-gold-400 hover:text-gold-300">
                All services →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="footer-h">Areas We Cover</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {locations.slice(0, 6).map((l) => (
              <li key={l.id}>
                <Link href={`/locations/${l.slug}`} className="text-brand-200 hover:text-white">
                  {l.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/locations" className="font-semibold text-gold-400 hover:text-gold-300">
                All areas →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="footer-h">Get in touch</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <CallLink numbers={callNumbers} className="font-semibold text-white hover:text-gold-300" />
            </li>
            <li>
              <a href={`mailto:${settings.email}`} className="text-brand-200 hover:text-white">
                {settings.email}
              </a>
            </li>
            <li className="text-brand-200">
              {settings.street}, {settings.locality}
              <br />
              {settings.region} {settings.postalCode}
            </li>
            <li className="text-brand-200">
              {(settings.hours ?? [])
                .map((h) => (h.closed ? `${h.day}: Closed` : `${h.day}: ${h.open}–${h.close}`))
                .join(' · ')}
            </li>
            {settings.emergencyPhone && (
              <li className="text-brand-200">
                {settings.hoursNote || '24/7 emergency support'}:{' '}
                <a href={`tel:${settings.emergencyPhoneE164 || ''}`} className="font-semibold text-white hover:text-gold-300">
                  {settings.emergencyPhone}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-brand-300 sm:flex-row">
          <p>© {year} {settings.businessName || 'Direct Pc Fix'}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/faqs" className="hover:text-white">FAQs</Link>
            <Link href="/reviews" className="hover:text-white">Reviews</Link>
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
