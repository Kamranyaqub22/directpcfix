import 'server-only'
import { cache } from 'react'
import { getPayload } from 'payload'
import type { Where } from 'payload'
import config from '@payload-config'
import type {
  Service,
  Location,
  Faq,
  Post,
  Testimonial,
  SubscriptionPlan,
  SiteSetting,
} from '../payload-types'

/** Shared Payload Local API client (cached per request). */
export const getClient = cache(async () => getPayload({ config }))

export const getSiteSettings = cache(async (): Promise<SiteSetting> => {
  const payload = await getClient()
  return payload.findGlobal({ slug: 'site-settings', depth: 1 })
})

export const getServices = cache(async (): Promise<Service[]> => {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'services',
    limit: 100,
    sort: 'order',
    depth: 1,
  })
  return docs
})

export const getServiceBySlug = cache(async (slug: string): Promise<Service | null> => {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'services',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  return docs[0] ?? null
})

export const getLocations = cache(async (): Promise<Location[]> => {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'locations',
    limit: 100,
    sort: 'order',
    depth: 1,
  })
  return docs
})

export const getLocationBySlug = cache(async (slug: string): Promise<Location | null> => {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'locations',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 1,
  })
  return docs[0] ?? null
})

export const getFaqs = cache(async (): Promise<Faq[]> => {
  const payload = await getClient()
  const { docs } = await payload.find({ collection: 'faqs', limit: 200, sort: 'order' })
  return docs
})

export const getPlans = cache(async (): Promise<SubscriptionPlan[]> => {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'subscription-plans',
    limit: 50,
    sort: 'order',
  })
  return docs
})

export const getTestimonials = cache(async (featuredOnly = false): Promise<Testimonial[]> => {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'testimonials',
    limit: 50,
    ...(featuredOnly ? { where: { featured: { equals: true } } } : {}),
  })
  return docs
})

// A post is publicly visible once it's published, or once a scheduled
// post's publishedAt date has passed — checked at request time, no
// background job required to "flip" it live.
const publicPostWhere: Where = {
  or: [
    { status: { equals: 'published' } },
    { and: [{ status: { equals: 'scheduled' } }, { publishedAt: { less_than_equal: new Date().toISOString() } }] },
  ],
}

export const getPosts = cache(async (limit = 50): Promise<Post[]> => {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'posts',
    where: publicPostWhere,
    sort: '-publishedAt',
    limit,
    depth: 1,
  })
  return docs
})

export const getPostBySlug = cache(async (slug: string): Promise<Post | null> => {
  const payload = await getClient()
  const { docs } = await payload.find({
    collection: 'posts',
    where: { and: [{ slug: { equals: slug } }, publicPostWhere] },
    limit: 1,
    depth: 1,
  })
  return docs[0] ?? null
})
