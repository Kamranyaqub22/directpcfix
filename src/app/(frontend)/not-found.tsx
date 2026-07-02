import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="font-heading text-7xl font-bold text-brand-200">404</span>
      <h1 className="mt-4 text-3xl text-brand-900">Page not found</h1>
      <p className="mt-3 max-w-md text-ink-600">
        Sorry, we couldn't find that page. It may have moved, or the link might be out of date.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">Back to home</Link>
        <Link href="/services" className="btn btn-ghost">Browse services</Link>
      </div>
    </section>
  )
}
