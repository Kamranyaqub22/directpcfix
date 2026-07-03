import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPostBySlug, getPosts, getSiteSettings } from '../../../../lib/data'
import { RichText } from '../../../../components/RichText'
import { PageHeader } from '../../../../components/PageHeader'
import { CtaBand } from '../../../../components/CtaBand'
import { StructuredData } from '../../../../components/StructuredData'
import { mediaUrl, absoluteUrl, SITE_URL } from '../../../../lib/utils'
import { buildMetadata } from '../../../../lib/seo'

type Params = { params: Promise<{ slug: string }> }

// Site is otherwise fully static, but scheduled posts need this page to
// refresh periodically in production so a post goes live on its date
// without waiting for the next deploy. Also lets a not-yet-built slug
// (a post whose date passed after the last build) render on demand.
export const revalidate = 3600
export const dynamicParams = true

export async function generateStaticParams() {
  try {
    const posts = await getPosts(200)
    return posts.map((p) => ({ slug: p.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return buildMetadata({ title: 'Article not found', path: `/blog/${slug}`, noindex: true })
  return buildMetadata({
    title: post.seo?.title || post.title,
    description: post.seo?.description || post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.seo?.image || post.coverImage,
    type: 'article',
  })
}

function formatDate(value?: string | null) {
  if (!value) return ''
  return new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params
  const [post, settings, allPosts] = await Promise.all([
    getPostBySlug(slug),
    getSiteSettings(),
    getPosts(),
  ])
  if (!post) notFound()

  const cover = mediaUrl(post.coverImage, 'hero') || `/images/blog-${post.slug}.webp`
  const more = allPosts.filter((p) => p.id !== post.id).slice(0, 3)

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt || undefined,
    image: cover ? absoluteUrl(cover) : `${SITE_URL}/og-default.png`,
    author: { '@type': 'Organization', name: settings.businessName || 'Direct Pc Fix' },
    publisher: { '@type': 'Organization', name: settings.businessName || 'Direct Pc Fix' },
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  }

  return (
    <>
      <StructuredData data={articleSchema} />
      <PageHeader
        eyebrow={post.tags?.[0]?.tag || 'Advice'}
        title={post.title}
        subtitle={formatDate(post.publishedAt)}
        crumbs={[
          { name: 'Advice', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
        image={cover}
        imageAlt={post.title}
      />

      <article className="container-page py-16 lg:py-20">
        <div className="mx-auto max-w-3xl">
          <RichText data={post.body} className="text-lg" />

          {post.tags && post.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-2 border-t border-ink-100 pt-6">
              {post.tags.map((t) => (
                <span key={t.id ?? t.tag} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                  {t.tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {more.length > 0 && (
          <div className="mx-auto mt-16 max-w-5xl border-t border-ink-100 pt-12">
            <h2 className="text-xl font-semibold text-brand-900">More advice</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {more.map((p) => (
                <Link key={p.id} href={`/blog/${p.slug}`} className="card group flex h-full flex-col p-5 transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                  <h3 className="text-base font-semibold leading-snug text-brand-900 group-hover:text-brand-700">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm text-ink-600">{p.excerpt}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>

      <CtaBand phone={settings.phone} phoneE164={settings.phoneE164 || ''} />
    </>
  )
}
