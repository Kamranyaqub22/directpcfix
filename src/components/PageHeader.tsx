import Link from 'next/link'
import Image from 'next/image'
import { StructuredData } from './StructuredData'
import { breadcrumbSchema } from '../lib/schema'

type Crumb = { name: string; path: string }

/** Consistent navy page hero with breadcrumbs, used across interior pages. */
export function PageHeader({
  eyebrow,
  title,
  subtitle,
  crumbs = [],
  image,
  imageAlt = '',
}: {
  eyebrow?: string
  title: string
  subtitle?: string
  crumbs?: Crumb[]
  image?: string
  imageAlt?: string
}) {
  const trail: Crumb[] = [{ name: 'Home', path: '/' }, ...crumbs]
  return (
    <section className="relative overflow-hidden bg-brand-950 text-white">
      {image ? (
        <>
          <Image
            src={image}
            alt={imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Left-weighted scrim: keeps title crisp, lets the photo show on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-950 via-brand-950/80 to-brand-950/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-950/70 via-transparent to-brand-950/30" />
        </>
      ) : (
        <>
          <div className="pointer-events-none absolute -right-32 -top-40 h-[32rem] w-[32rem] rounded-full bg-brand-700/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-gold-500/10 blur-3xl" />
        </>
      )}
      {trail.length > 1 && <StructuredData data={breadcrumbSchema(trail)} />}
      <div className="container-page relative py-14 lg:py-20">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-brand-200/80">
            {trail.map((c, i) => {
              const last = i === trail.length - 1
              return (
                <li key={c.path} className="flex items-center gap-1.5">
                  {last ? (
                    <span className="text-brand-100" aria-current="page">{c.name}</span>
                  ) : (
                    <Link href={c.path} className="hover:text-white">{c.name}</Link>
                  )}
                  {!last && <span aria-hidden className="text-brand-400">/</span>}
                </li>
              )
            })}
          </ol>
        </nav>
        {eyebrow && (
          <span className="eyebrow text-gold-400">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
            {eyebrow}
          </span>
        )}
        <h1 className="mt-4 max-w-3xl text-3xl leading-[1.1] text-white sm:text-4xl lg:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-brand-100/90">{subtitle}</p>}
      </div>
    </section>
  )
}
