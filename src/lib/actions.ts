'use server'

import { headers } from 'next/headers'
import { getClient } from './data'
import { sendEnquiryEmail, sendCustomerConfirmationEmail } from './mail'
import type { Enquiry } from '../payload-types'

export type EnquiryState = {
  status: 'idle' | 'success' | 'error'
  message?: string
}

type EnquiryType = NonNullable<Enquiry['type']>
const VALID_TYPES: EnquiryType[] = ['booking', 'quote', 'subscription', 'contact']
const VALID_TIMES = ['morning', 'afternoon', 'evening']

function str(form: FormData, key: string): string | undefined {
  const v = form.get(key)
  if (typeof v !== 'string') return undefined
  const trimmed = v.trim()
  return trimmed.length ? trimmed : undefined
}

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

const TYPE_LABELS: Record<EnquiryType, string> = {
  booking: 'Repair booking',
  quote: 'Quote request',
  subscription: 'Care plan request',
  contact: 'Contact enquiry',
}

const CONFIRMATION_INTROS: Record<EnquiryType, string> = {
  booking: "we've received your booking request and will confirm your appointment shortly.",
  quote: "we've received your quote request and will get back to you shortly with pricing.",
  subscription: "we've received your care plan request and will be in touch shortly to get you set up.",
  contact: "we've received your message and will be in touch shortly.",
}

/**
 * Handles all website form submissions (contact, booking, quote, care-plan
 * request). Saves an Enquiry via the Payload Local API and emails the business.
 * Designed for use with React's `useActionState`.
 */
export async function submitEnquiry(
  _prev: EnquiryState,
  form: FormData,
): Promise<EnquiryState> {
  try {
    // Honeypot — bots fill hidden fields; humans don't.
    if (str(form, 'hp_field')) return { status: 'success', message: "Thanks — we'll be in touch shortly." }

    const rawType = str(form, 'type') as EnquiryType | undefined
    const type: EnquiryType = rawType && VALID_TYPES.includes(rawType) ? rawType : 'contact'

    const name = str(form, 'name')
    const email = str(form, 'email')
    const phone = str(form, 'phone')

    if (!name) return { status: 'error', message: 'Please enter your name.' }
    if (!phone && !email) return { status: 'error', message: 'Please leave a phone number or email so we can reply.' }
    if (email && !isEmail(email)) return { status: 'error', message: 'That email address doesn’t look right.' }

    const preferredTimeRaw = str(form, 'preferredTime')
    const preferredTime =
      preferredTimeRaw && VALID_TIMES.includes(preferredTimeRaw) ? preferredTimeRaw : undefined
    const preferredDate = str(form, 'preferredDate')

    const data = {
      type,
      name,
      email,
      phone,
      device: str(form, 'device'),
      service: str(form, 'service'),
      postcode: str(form, 'postcode'),
      preferredDate: preferredDate ? new Date(preferredDate).toISOString() : undefined,
      preferredTime: preferredTime as Enquiry['preferredTime'],
      message: str(form, 'message'),
      meta: {
        sourcePage: str(form, 'sourcePage'),
        userAgent: (await headers()).get('user-agent') ?? undefined,
      },
    }

    // Saving the enquiry is the part that must succeed — this is the source of
    // truth (visible in /admin) and is what the "success" message promises.
    const payload = await getClient()
    await payload.create({ collection: 'enquiries', data, overrideAccess: true })

    const lines = [
      `New ${TYPE_LABELS[type]} from the website`,
      '',
      `Name:    ${name}`,
      phone ? `Phone:   ${phone}` : null,
      email ? `Email:   ${email}` : null,
      data.postcode ? `Postcode:${data.postcode}` : null,
      data.service ? `Service: ${data.service}` : null,
      data.device ? `Device:  ${data.device}` : null,
      data.preferredDate ? `Date:    ${preferredDate}` : null,
      preferredTime ? `Time:    ${preferredTime}` : null,
      data.message ? `\nMessage:\n${data.message}` : null,
      data.meta.sourcePage ? `\n(Sent from ${data.meta.sourcePage})` : null,
    ].filter(Boolean)

    // Emailing is a notification, not the source of truth — a bad SMTP
    // password or a blocked port must not make a successfully-saved enquiry
    // look like a failure to the customer.
    try {
      await sendEnquiryEmail({
        subject: `${TYPE_LABELS[type]} — ${name}`,
        text: lines.join('\n'),
        replyTo: email,
      })
    } catch (mailErr) {
      console.error('sendEnquiryEmail failed (enquiry was still saved):', mailErr)
    }

    // Best-effort confirmation to the customer — never blocks the saved enquiry.
    if (email) {
      try {
        const summaryLines = [
          data.service ? `Service: ${data.service}` : null,
          data.device ? `Device:  ${data.device}` : null,
          data.postcode ? `Postcode:${data.postcode}` : null,
          data.preferredDate ? `Date:    ${preferredDate}` : null,
          preferredTime ? `Time:    ${preferredTime}` : null,
          data.message ? `\nYour message:\n${data.message}` : null,
        ].filter(Boolean)

        await sendCustomerConfirmationEmail({
          to: email,
          subject: `We've received your ${TYPE_LABELS[type].toLowerCase()} — Direct Pc Fix`,
          text: [
            `Hi ${name},`,
            '',
            `Thanks for contacting Direct Pc Fix — ${CONFIRMATION_INTROS[type]}`,
            ...(summaryLines.length ? ['', ...summaryLines] : []),
            '',
            'If anything is urgent, call us on 0208 616 0663 (or 07405 119098 for emergency support), or reply to this email.',
            '',
            'Direct Pc Fix',
            '166-168 Central Road, Worcester Park, Surrey, KT4 8HQ',
          ].join('\n'),
        })
      } catch (mailErr) {
        console.error('sendCustomerConfirmationEmail failed (enquiry was still saved):', mailErr)
      }
    }

    return {
      status: 'success',
      message:
        type === 'booking'
          ? "Thanks — your booking request is in. We'll confirm your appointment shortly."
          : "Thanks — we've received your message and will be in touch shortly.",
    }
  } catch (err) {
    console.error('submitEnquiry failed:', err)
    return {
      status: 'error',
      message: 'Something went wrong sending your message. Please call us on 0208 616 0663 instead.',
    }
  }
}
