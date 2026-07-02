import { SITE_URL, tokens } from './utils'
import type { SiteSetting, Faq, Testimonial, Location, Service } from '../payload-types'

const dayMap: Record<string, string[]> = {
  'Mon–Sat': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  Mon: ['Monday'],
  Tue: ['Tuesday'],
  Wed: ['Wednesday'],
  Thu: ['Thursday'],
  Fri: ['Friday'],
  Sat: ['Saturday'],
  Sun: ['Sunday'],
}

/** LocalBusiness / ComputerRepair schema — the backbone of local SEO. */
export function localBusinessSchema(settings: SiteSetting) {
  const hours = (settings.hours ?? [])
    .filter((h) => !h.closed && h.open && h.close)
    .map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: dayMap[h.day] ?? [h.day],
      opens: h.open,
      closes: h.close,
    }))

  const rating = settings.aggregateRating
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ComputerRepair'],
    '@id': `${SITE_URL}/#business`,
    name: settings.businessName || 'Direct Pc Fix',
    url: SITE_URL,
    telephone: settings.phone,
    email: settings.email,
    image: `${SITE_URL}/og-default.png`,
    priceRange: '££',
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings.street,
      addressLocality: settings.locality,
      addressRegion: settings.region,
      postalCode: settings.postalCode,
      addressCountry: settings.country || 'GB',
    },
    ...(settings.lat && settings.lng
      ? { geo: { '@type': 'GeoCoordinates', latitude: settings.lat, longitude: settings.lng } }
      : {}),
    areaServed: settings.areasServed,
    openingHoursSpecification: hours,
    ...(rating?.value && rating?.count
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: rating.value,
            reviewCount: rating.count,
          },
        }
      : {}),
  }
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

/**
 * Per-area LocalBusiness schema for /locations/[slug] — a distinct @id and
 * areaServed (the town + its postcodes) so each area page carries its own local
 * signal, with geo pointing at the area itself.
 */
export function areaBusinessSchema(settings: SiteSetting, location: Location) {
  const postcodes = tokens(location.postcodes)
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'ComputerRepair'],
    '@id': `${SITE_URL}/locations/${location.slug}#business`,
    name: `${settings.businessName || 'Direct Pc Fix'} — Computer Repair in ${location.name}`,
    url: `${SITE_URL}/locations/${location.slug}`,
    telephone: settings.phone,
    email: settings.email,
    image: `${SITE_URL}/og-default.png`,
    priceRange: '££',
    parentOrganization: { '@id': `${SITE_URL}/#business` },
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings.street,
      addressLocality: settings.locality,
      addressRegion: settings.region,
      postalCode: settings.postalCode,
      addressCountry: settings.country || 'GB',
    },
    ...(location.lat && location.lng
      ? { geo: { '@type': 'GeoCoordinates', latitude: location.lat, longitude: location.lng } }
      : {}),
    areaServed: [
      { '@type': 'City', name: location.name },
      ...postcodes.map((pc) => ({ '@type': 'PostalCodeRangeSpecification', postalCode: pc } as const)),
    ],
  }
}

/** Service schema for /services/[slug], provided by the business across its areas. */
export function serviceSchema(settings: SiteSetting, service: Service, areas: string[] = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/services/${service.slug}#service`,
    serviceType: service.title,
    name: service.title,
    description: service.summary,
    url: `${SITE_URL}/services/${service.slug}`,
    provider: {
      '@type': ['LocalBusiness', 'ComputerRepair'],
      '@id': `${SITE_URL}/#business`,
      name: settings.businessName || 'Direct Pc Fix',
      telephone: settings.phone,
    },
    areaServed: areas.length ? areas.map((name) => ({ '@type': 'City', name })) : settings.areasServed,
    ...(service.startingPrice
      ? { offers: { '@type': 'Offer', priceCurrency: 'GBP', description: service.startingPrice } }
      : {}),
  }
}

export function reviewsSchema(businessName: string, testimonials: Testimonial[]) {
  return testimonials.map((t) => ({
    '@context': 'https://schema.org',
    '@type': 'Review',
    itemReviewed: { '@type': 'LocalBusiness', name: businessName },
    author: { '@type': 'Person', name: t.author },
    reviewRating: { '@type': 'Rating', ratingValue: t.rating, bestRating: 5 },
    reviewBody: t.quote,
  }))
}
