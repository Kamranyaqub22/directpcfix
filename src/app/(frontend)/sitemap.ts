import type { MetadataRoute } from 'next'
import { getServices, getLocations, getPosts } from '../../lib/data'
import { SITE_URL } from '../../lib/utils'

// Keeps scheduled blog posts appearing in the sitemap on their publish date
// without waiting for the next deploy — see blog/page.tsx.
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Tolerate an unseeded/empty DB at build time — fall back to static routes only.
  let services: Awaited<ReturnType<typeof getServices>> = []
  let locations: Awaited<ReturnType<typeof getLocations>> = []
  let posts: Awaited<ReturnType<typeof getPosts>> = []
  try {
    ;[services, locations, posts] = await Promise.all([getServices(), getLocations(), getPosts(200)])
  } catch {
    /* DB not ready — static paths still emitted below */
  }

  const staticPaths = [
    '',
    '/services',
    '/locations',
    '/subscription-plans',
    '/blog',
    '/faqs',
    '/reviews',
    '/about',
    '/contact',
    '/book',
  ]

  const now = new Date()

  const entries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.7,
  }))

  for (const s of services) {
    entries.push({ url: `${SITE_URL}/services/${s.slug}`, lastModified: s.updatedAt ? new Date(s.updatedAt) : now, changeFrequency: 'monthly', priority: 0.8 })
  }
  for (const l of locations) {
    entries.push({ url: `${SITE_URL}/locations/${l.slug}`, lastModified: l.updatedAt ? new Date(l.updatedAt) : now, changeFrequency: 'monthly', priority: 0.8 })
  }
  for (const p of posts) {
    entries.push({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.updatedAt ? new Date(p.updatedAt) : now, changeFrequency: 'yearly', priority: 0.6 })
  }

  return entries
}
