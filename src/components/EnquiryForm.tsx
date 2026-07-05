'use client'

import { useActionState } from 'react'
import { submitEnquiry, type EnquiryState } from '../lib/actions'

type Variant = 'contact' | 'booking' | 'quote' | 'subscription'

const initial: EnquiryState = { status: 'idle' }

const inputClass =
  'mt-1.5 w-full rounded-lg border border-ink-200 bg-white px-3.5 py-2.5 text-sm text-ink-900 shadow-sm outline-none transition-colors placeholder:text-ink-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-100'
const labelClass = 'block text-sm font-medium text-ink-800'

export function EnquiryForm({
  variant = 'contact',
  services = [],
  defaultService,
  submitLabel,
}: {
  variant?: Variant
  services?: { title: string; slug: string }[]
  defaultService?: string
  submitLabel?: string
}) {
  const [state, formAction, pending] = useActionState(submitEnquiry, initial)
  const sourcePage = typeof window !== 'undefined' ? window.location.pathname : ''

  if (state.status === 'success') {
    return (
      <div className="card flex flex-col items-center gap-3 p-8 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-success/10 text-success">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5 9-11" /></svg>
        </span>
        <h3 className="text-xl font-semibold text-brand-900">Message sent</h3>
        <p className="max-w-sm text-sm text-ink-600">{state.message}</p>
      </div>
    )
  }

  const isBooking = variant === 'booking'
  const isSubscription = variant === 'subscription'

  return (
    <form action={formAction} className="card space-y-4 p-6 sm:p-8">
      <input type="hidden" name="type" value={variant} />
      <input type="hidden" name="sourcePage" value={sourcePage} />
      {/* Honeypot — field name deliberately avoids autofill-triggering words
          (company/organization/name/etc); browser autofill was silently
          populating "company" on real submissions, causing them to be
          dropped as spam. */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field blank
          <input type="text" name="hp_field" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {isSubscription && (
        services.length > 0 ? (
          <div>
            <label htmlFor="ef-plan" className={labelClass}>Which plan?</label>
            <select id="ef-plan" name="service" defaultValue={defaultService ?? ''} className={inputClass}>
              <option value="">Select a plan…</option>
              {services.map((s) => (
                <option key={s.slug} value={s.title}>{s.title}</option>
              ))}
              <option value="Not sure yet">Not sure yet — please advise</option>
            </select>
          </div>
        ) : (
          defaultService && <input type="hidden" name="service" value={defaultService} />
        )
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ef-name" className={labelClass}>Name <span className="text-brand-500">*</span></label>
          <input id="ef-name" name="name" required autoComplete="name" className={inputClass} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="ef-phone" className={labelClass}>Phone</label>
          <input id="ef-phone" name="phone" type="tel" autoComplete="tel" className={inputClass} placeholder="Best number to reach you" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ef-email" className={labelClass}>Email</label>
          <input id="ef-email" name="email" type="email" autoComplete="email" className={inputClass} placeholder="you@example.com" />
        </div>
        <div>
          <label htmlFor="ef-postcode" className={labelClass}>Postcode</label>
          <input id="ef-postcode" name="postcode" autoComplete="postal-code" className={inputClass} placeholder="e.g. KT4 8HQ" />
        </div>
      </div>

      {isBooking && (
        <div>
          <label htmlFor="ef-device" className={labelClass}>Device / make</label>
          <input id="ef-device" name="device" className={inputClass} placeholder="e.g. Dell laptop, MacBook Pro" />
        </div>
      )}

      {!isSubscription && services.length > 0 && (
        <div>
          <label htmlFor="ef-service" className={labelClass}>What do you need help with?</label>
          <select id="ef-service" name="service" defaultValue={defaultService ?? ''} className={inputClass}>
            <option value="">Select a service…</option>
            {services.map((s) => (
              <option key={s.slug} value={s.title}>{s.title}</option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </div>
      )}

      {isBooking && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ef-date" className={labelClass}>Preferred date</label>
            <input id="ef-date" name="preferredDate" type="date" className={inputClass} />
          </div>
          <div>
            <label htmlFor="ef-time" className={labelClass}>Preferred time</label>
            <select id="ef-time" name="preferredTime" defaultValue="" className={inputClass}>
              <option value="">No preference</option>
              <option value="morning">Morning (9–12)</option>
              <option value="afternoon">Afternoon (12–4)</option>
              <option value="evening">Evening (4–7)</option>
            </select>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="ef-message" className={labelClass}>
          {isBooking ? "What's the problem?" : 'Message'}
        </label>
        <textarea
          id="ef-message"
          name="message"
          rows={isBooking ? 3 : 4}
          className={inputClass}
          placeholder={
            isBooking
              ? 'Briefly describe the fault or symptoms…'
              : 'How can we help?'
          }
        />
      </div>

      {state.status === 'error' && (
        <p className="rounded-lg bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700">{state.message}</p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={pending} className="btn btn-primary w-full sm:w-auto disabled:opacity-60">
          {pending ? 'Sending…' : submitLabel ?? (isBooking ? 'Request booking' : 'Send message')}
        </button>
        <p className="text-xs text-ink-500">We reply the same working day. No spam, ever.</p>
      </div>
    </form>
  )
}
