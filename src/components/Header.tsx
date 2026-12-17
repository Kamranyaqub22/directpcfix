'use client'

import { useEffect, useState } from 'react'
import { callNumberForPath, type CallNumbers } from '../lib/phone'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Logo } from './Logo'

const NAV = [
  { href: '/services', label: 'Services' },
  { href: '/locations', label: 'Areas We Cover' },
  { href: '/subscription-plans', label: 'Care Plans' },
  { href: '/blog', label: 'Advice' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export function Header({ callNumbers }: { callNumbers: CallNumbers }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const { display: phone, e164: phoneE164 } = callNumberForPath(pathname, callNumbers)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow ${
        scrolled ? 'bg-white/95 shadow-[0_2px_16px_-8px_rgba(16,36,56,0.3)] backdrop-blur' : 'bg-white'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {NAV.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active ? 'text-brand-700' : 'text-ink-700 hover:text-brand-700'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a href={`tel:${phoneE164}`} className="hidden items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-brand-800 hover:bg-brand-50 sm:inline-flex">
            <PhoneIcon />
            {phone}
          </a>
          <Link href="/book" className="btn btn-primary hidden text-sm sm:inline-flex">
            Book a Repair
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-lg text-brand-900 hover:bg-brand-50 lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink-100 bg-white lg:hidden">
          <nav className="container-page flex flex-col py-3" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-2 py-3 text-base font-medium text-ink-800 hover:bg-brand-50"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href={`tel:${phoneE164}`} className="btn btn-ghost text-sm">
                <PhoneIcon /> Call
              </a>
              <Link href="/book" className="btn btn-primary text-sm">
                Book a Repair
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 4h3l1.5 5-2 1.5a11 11 0 0 0 5 5l1.5-2 5 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4Z" />
    </svg>
  )
}
