import type { Metadata } from 'next'
import { getSiteSettings, getServices } from '../../../lib/data'
import { PageHeader } from '../../../components/PageHeader'
import { EnquiryForm } from '../../../components/EnquiryForm'
import { buildMetadata } from '../../../lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Contact Us',
  description:
    'Get in touch with Direct Pc Fix in Worcester Park. Call 0208 616 0663, email us, or send a message for a free, no-obligation quote.',
  path: '/contact',
})

export default async function ContactPage() {
  const [settings, services] = await Promise.all([getSiteSettings(), getServices()])
  const mapQuery = encodeURIComponent(
    [settings.street, settings.locality, settings.region, settings.postalCode].filter(Boolean).join(', '),
  )

  return (
    <>
      <PageHeader
        eyebrow="Get in touch"
        title="Contact us"
        subtitle="Call, email, or send a message below — we reply the same working day. Free, no-obligation advice, always."
        crumbs={[{ name: 'Contact', path: '/contact' }]}
        image="/images/contact.webp"
        imageAlt="Friendly computer repair support"
      />

      <section className="container-page grid gap-10 py-16 lg:grid-cols-[1fr_1.2fr] lg:py-20">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <a href={`tel:${settings.phoneE164 || ''}`} className="card flex items-center gap-4 p-5 transition-colors hover:border-brand-200">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700"><PhoneIcon /></span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-ink-500">Call us</span>
                <span className="text-base font-semibold text-brand-900">{settings.phone}</span>
              </span>
            </a>
            <a href={`mailto:${settings.email}`} className="card flex items-center gap-4 p-5 transition-colors hover:border-brand-200">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-700"><MailIcon /></span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-ink-500">Email us</span>
                <span className="text-base font-semibold text-brand-900 break-all">{settings.email}</span>
              </span>
            </a>
          </div>

          <div className="card p-6">
            <h2 className="text-lg font-semibold text-brand-900">Visit our workshop</h2>
            <p className="mt-2 text-sm text-ink-700">
              {settings.street}<br />
              {settings.locality}, {settings.region}<br />
              {settings.postalCode}
            </p>
            <div className="mt-4">
              <span className="text-xs font-semibold uppercase tracking-wide text-ink-500">Opening hours</span>
              <ul className="mt-2 space-y-1 text-sm text-ink-700">
                {(settings.hours ?? []).map((h) => (
                  <li key={h.id ?? h.day} className="flex justify-between gap-4">
                    <span className="font-medium text-brand-900">{h.day}</span>
                    <span>{h.closed ? 'Closed' : `${h.open} – ${h.close}`}</span>
                  </li>
                ))}
              </ul>
              {settings.hoursNote && (
                <p className="mt-2 text-xs text-ink-500">
                  {settings.hoursNote}
                  {settings.emergencyPhone && (
                    <>
                      : <a href={`tel:${settings.emergencyPhoneE164 || ''}`} className="font-semibold text-brand-700">{settings.emergencyPhone}</a>
                    </>
                  )}
                </p>
              )}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-ink-100">
            <iframe
              title="Map to Direct Pc Fix"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-64 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div>
          <EnquiryForm variant="contact" services={services.map((s) => ({ title: s.title, slug: s.slug }))} />
        </div>
      </section>
    </>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h3l1.5 5-2 1.5a11 11 0 0 0 5 5l1.5-2 5 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4Z" /></svg>
  )
}
function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
  )
}
