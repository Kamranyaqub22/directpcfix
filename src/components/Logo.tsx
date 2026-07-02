import Link from 'next/link'

/**
 * Brand mark — a monitor with a gold "fixed" check inside a navy gradient tile,
 * paired with the DirectPcFix wordmark. Reads clearly down to favicon size.
 */
export function Logo({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const wordColor = variant === 'light' ? 'text-white' : 'text-brand-900'
  const subColor = variant === 'light' ? 'text-brand-100' : 'text-ink-500'
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="Direct Pc Fix — home">
      <span className="relative grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-600 via-brand-800 to-brand-950 shadow-[0_4px_12px_-4px_rgba(16,36,56,0.5)] ring-1 ring-inset ring-white/10 transition-transform group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3.4" y="4" width="17.2" height="11.6" rx="2.1" stroke="#dce8f5" strokeWidth="1.7" />
          <path d="M12 15.6v3.1M8.4 18.9h7.2" stroke="#dce8f5" strokeWidth="1.7" />
          <path d="m8.3 9.9 2.6 2.6 4.8-5.1" stroke="#ffb61f" strokeWidth="2.3" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={`font-heading text-lg font-bold tracking-tight ${wordColor}`}>
          Direct<span className="text-gold-500">Pc</span>Fix
        </span>
        <span className={`text-[0.68rem] font-medium tracking-wide ${subColor}`}>
          Computer &amp; Laptop Repair
        </span>
      </span>
    </Link>
  )
}
