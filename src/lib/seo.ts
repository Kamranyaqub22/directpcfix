import type { Metadata } from 'next'
import { SITE_URL, mediaFrom } from './utils'
import type { Media } from '../payload-types'

type SeoInput = {
  title: string
  description?: string | null
  path: string
  image?: number | Media | null
  noindex?: boolean
  type?: 'website' | 'article'
}

const SITE_NAME = 'Direct Pc Fix'

/** Build consistent per-page metadata (title, canonical, OG/Twitter). */
export function buildMetadata({
  title,
  description,
  path,
  image,
  noindex,
  type = 'website',
}: SeoInput): Metadata {
  const url = `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
  const media = mediaFrom(image ?? null)
  const ogImage = media?.url ? `${SITE_URL}${media.url}` : `${SITE_URL}/og-default.png`
  const desc = description ?? undefined

  return {
    title,
    description: desc,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description: desc,
      url,
      siteName: SITE_NAME,
      locale: 'en_GB',
      type,
      images: [{ url: ogImage, width: 1200, height: 630, alt: media?.alt ?? title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: desc,
      images: [ogImage],
    },
  }
}
