import type { Media } from '../payload-types'

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

/** Resolve a Payload upload (or relation) to a usable image object. */
export function mediaFrom(value: number | Media | null | undefined): Media | null {
  if (!value || typeof value === 'number') return null
  return value
}

export function mediaUrl(value: number | Media | null | undefined, size?: string): string | null {
  const media = mediaFrom(value)
  if (!media) return null
  if (size && media.sizes && (media.sizes as Record<string, { url?: string | null }>)[size]?.url) {
    return (media.sizes as Record<string, { url?: string | null }>)[size].url ?? media.url ?? null
  }
  return media.url ?? null
}

export function absoluteUrl(path = ''): string {
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

/** Split a comma/space separated string into trimmed, non-empty tokens. */
export function tokens(value?: string | null): string[] {
  if (!value) return []
  return value
    .split(/[,\n]/)
    .map((t) => t.trim())
    .filter(Boolean)
}
