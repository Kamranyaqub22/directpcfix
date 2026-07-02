import type { MetadataRoute } from 'next'
import { getServices, getLocations, getPosts } from '../../lib/data'
import { SITE_URL } from '../../lib/utils'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, locations, posts] = await Promise.all([
    getServices(),
    getLocations(),
    getPosts(200),
  ])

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
