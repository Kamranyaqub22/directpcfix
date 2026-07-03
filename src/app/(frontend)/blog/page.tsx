import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { getPosts, getSiteSettings } from '../../../lib/data'
import { Reveal } from '../../../components/Reveal'
import { PageHeader } from '../../../components/PageHeader'
import { CtaBand } from '../../../components/CtaBand'
import { mediaUrl } from '../../../lib/utils'
import { buildMetadata } from '../../../lib/seo'

export const metadata: Metadata = buildMetadata({
  title: 'Advice & Tech Tips',
  description:
    'Practical computer advice from the Direct Pc Fix team — repair tips, upgrade guides and how to keep your PC and Mac running smoothly.',
  path: '/blog',
})

// Site is otherwise fully static, but scheduled posts need this page to
// refresh periodically in production so a post goes live on its date
// without waiting for the next deploy.
export const revalidate = 3600

function formatDate(value?: string | null) {
  if (!value) return ''
  return new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default async function BlogPage() {
  const [posts, settings] = await Promise.all([getPosts(), getSiteSettings()])

  return (
    <>
      <PageHeader
        eyebrow="Advice"
        title="Tech tips & computer advice"
        subtitle="Straight-talking guides from our workshop — spot problems early, get more life from your machine, and stay safe online."
        crumbs={[{ name: 'Advice', path: '/blog' }]}
        image="/images/service-windows-support.webp"
        imageAlt="Computer advice and tech tips"
      />

      <section className="container-page py-16 lg:py-20">
        {posts.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => {
              const cover = mediaUrl(p.coverImage, 'card') || `/images/blog-${p.slug}.webp`
              return (
                <Reveal key={p.id} delay={(i % 3) * 60}>
                  <Link href={`/blog/${p.slug}`} className="card group flex h-full flex-col overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                    <div className="relative aspect-[16/10] overflow-hidden bg-brand-100">
                      {cover ? (
                        <Image src={cover} alt="" fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width:768px) 100vw, 33vw" />
                      ) : (
                        <div className="grid h-full place-items-center bg-gradient-to-br from-brand-800 to-brand-950 text-gold-400/40">
                          <svg viewBox="0 0 24 24" className="h-12 w-12" fill="none" stroke="currentColor" strokeWidth={1.4}><rect x="4" y="5" width="16" height="11" rx="1.5" /><path d="M2 20h20" /></svg>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      {p.tags && p.tags.length > 0 && (
                        <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">{p.tags[0].tag}</span>
                      )}
                      <h2 className="mt-2 text-lg font-semibold leading-snug text-brand-900 group-hover:text-brand-700">{p.title}</h2>
                      <p className="mt-2 flex-1 text-sm text-ink-600">{p.excerpt}</p>
                      <span className="mt-4 text-xs text-ink-500">{formatDate(p.publishedAt)}</span>
                    </div>
                  </Link>
                </Reveal>
              )
            })}
          </div>
        ) : (
          <p className="text-center text-ink-500">No articles published yet — check back soon.</p>
        )}
      </section>

      <CtaBand phone={settings.phone} phoneE164={settings.phoneE164 || ''} />
    </>
  )
}
