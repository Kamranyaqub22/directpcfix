import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Link from 'next/link'
import './globals.css'
import { Header } from '../../components/Header'
import { Footer } from '../../components/Footer'
import { CallLink } from '../../components/CallLink'
import { WhatsAppWidget } from '../../components/WhatsAppWidget'
import { StructuredData } from '../../components/StructuredData'
import { GoogleAnalytics } from '../../components/GoogleAnalytics'
import { getSiteSettings, getServices, getLocations } from '../../lib/data'
import { localBusinessSchema } from '../../lib/schema'
import { SITE_URL } from '../../lib/utils'
import type { CallNumbers } from '../../lib/phone'

const inter = localFont({
  src: './fonts/Inter-Variable.woff2',
  weight: '400 700',
  variable: '--font-inter',
  display: 'swap',
})
const sora = localFont({
  src: './fonts/Sora-Variable.woff2',
  weight: '400 700',
  variable: '--font-sora',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Direct Pc Fix | Computer, Mac & Laptop Repair in Worcester Park, Surrey',
    template: '%s | Direct Pc Fix',
  },
  description:
    'Fast, friendly PC, Mac & laptop repair across Worcester Park, Surrey & Central London. No fix, no fee. No call-out charge. Call 07776 817770.',
  icons: { icon: '/favicon.svg' },
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const [settings, services, locations] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getLocations(),
  ])

  const callNumbers: CallNumbers = {
    mobile: { display: settings.phone, e164: settings.phoneE164 || '' },
    landline:
      settings.landline && settings.landlineE164
        ? { display: settings.landline, e164: settings.landlineE164 }
        : null,
    landlineSlugs: locations.filter((l) => l.showLandline && l.slug).map((l) => l.slug as string),
  }

  return (
    <html lang="en-GB" className={`${inter.variable} ${sora.variable}`}>
      <body>
        <GoogleAnalytics id={process.env.NEXT_PUBLIC_GA_ID} />
        <StructuredData data={localBusinessSchema(settings)} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-brand-800 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header callNumbers={callNumbers} />
        <main id="main">{children}</main>
        <Footer settings={settings} services={services} locations={locations} callNumbers={callNumbers} />
        <WhatsAppWidget phone={settings.whatsapp || '+447776817770'} />

        {/* Mobile sticky call bar */}
        <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-px border-t border-ink-200 bg-white sm:hidden">
          <CallLink numbers={callNumbers} className="flex items-center justify-center gap-2 py-3 text-sm font-semibold text-brand-800">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h3l1.5 5-2 1.5a11 11 0 0 0 5 5l1.5-2 5 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4Z" /></svg>
            Call now
          </CallLink>
          <Link href="/book" className="flex items-center justify-center gap-2 bg-gold-400 py-3 text-sm font-semibold text-brand-950">
            Book a Repair
          </Link>
        </div>
        <div className="h-14 sm:hidden" aria-hidden />
      </body>
    </html>
  )
}
