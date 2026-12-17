/**
 * Which number a "Call" link should dial.
 *
 * The business has one mobile (07776 817770) used for calls, WhatsApp and
 * 24/7 emergencies everywhere. The landline (0208 616 0663) is shown ONLY as
 * the call number on area pages for areas inside the M25 — those locations
 * have "Inside the M25" ticked in /admin → Locations. WhatsApp and the
 * emergency line always stay on the mobile.
 */
export type PhoneNumber = { display: string; e164: string }

export type CallNumbers = {
  mobile: PhoneNumber
  landline: PhoneNumber | null
  /** Slugs of locations whose page should show the landline. */
  landlineSlugs: string[]
}

export function callNumberForPath(pathname: string | null, numbers: CallNumbers): PhoneNumber {
  if (!numbers.landline || !pathname) return numbers.mobile
  const match = /^\/locations\/([^/?#]+)\/?$/.exec(pathname)
  return match && numbers.landlineSlugs.includes(decodeURIComponent(match[1]))
    ? numbers.landline
    : numbers.mobile
}

/** The number for one location's own page (server-side). */
export function callNumberForLocation(
  location: { showLandline?: boolean | null },
  settings: { phone: string; phoneE164?: string | null; landline?: string | null; landlineE164?: string | null },
): PhoneNumber {
  if (location.showLandline && settings.landline && settings.landlineE164) {
    return { display: settings.landline, e164: settings.landlineE164 }
  }
  return { display: settings.phone, e164: settings.phoneE164 || '' }
}
