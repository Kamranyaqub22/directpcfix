import Link from 'next/link'

/** Reusable "ready to get it fixed?" conversion band shown at the foot of pages. */
export function CtaBand({
  phone,
  phoneE164,
  heading = 'Ready to get it fixed?',
  text = 'Book online in under a minute, or call us now for friendly, no-obligation advice.',
}: {
  phone: string
  phoneE164: string
  heading?: string
  text?: string
}) {
  return (
    <section className="container-page py-20">
      <div className="relative overflow-hidden rounded-3xl bg-brand-900 px-6 py-14 text-center text-white sm:px-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold-500/15 blur-2xl" />
        <h2 className="relative text-3xl text-white sm:text-4xl">{heading}</h2>
        <p className="relative mx-auto mt-3 max-w-xl text-brand-100/90">{text}</p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/book" className="btn btn-primary">Book a Repair</Link>
          <a href={`tel:${phoneE164}`} className="btn btn-ghost border-white/30 text-white hover:bg-white/10">
            {phone}
          </a>
        </div>
      </div>
    </section>
  )
}
