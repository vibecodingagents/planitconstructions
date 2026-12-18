'use client'

import { usePathname } from 'next/navigation'
import { useActionState } from 'react'

import { submitLead } from '@/lib/actions/submitLead'
import { HONEYPOT_FIELD, type LeadField, type LeadFormState } from '@/lib/actions/leadSchema'
import { whatsappHref } from '@/utilities/contact'
import { cn } from '@/utilities/cn'
import { Icon } from './Icon'

type Props = {
  services: { id: number; title: string }[]
  whatsappNumber?: string | null
  /** Pre-select a service, e.g. on a service detail page. */
  defaultServiceId?: number
  tone?: 'light' | 'dark'
}

const initialState: LeadFormState = { status: 'idle' }

export function LeadForm({ services, whatsappNumber, defaultServiceId, tone = 'light' }: Props) {
  const [state, formAction, pending] = useActionState(submitLead, initialState)
  const pathname = usePathname()
  const errors = state.status === 'error' ? (state.fieldErrors ?? {}) : {}
  const labelClass = cn('mb-1.5 block text-sm font-medium', tone === 'dark' ? 'text-white/90' : 'text-ink-soft')

  if (state.status === 'success') {
    return (
      <div role="status" className="rounded-2xl bg-white p-8 text-center text-ink shadow-sm">
        <p className="font-serif text-2xl">{state.message}</p>
        {whatsappNumber && (
          <a
            href={whatsappHref(whatsappNumber, 'Hi, I just requested a call on your website.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-6"
          >
            <Icon name="whatsapp" /> Chat on WhatsApp now
          </a>
        )}
      </div>
    )
  }

  const errorFor = (field: LeadField) =>
    errors[field] ? (
      <p id={`${field}-error`} className="mt-1 text-sm text-red-600">
        {errors[field]}
      </p>
    ) : null

  const describedBy = (field: LeadField) => (errors[field] ? `${field}-error` : undefined)

  return (
    <form action={formAction} className="grid gap-4 sm:grid-cols-2" noValidate>
      <input type="hidden" name="sourcePage" value={pathname} />
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label htmlFor="lead-name" className={labelClass}>Name *</label>
        <input id="lead-name" name="name" required autoComplete="name" className="field"
          aria-invalid={Boolean(errors.name)} aria-describedby={describedBy('name')} />
        {errorFor('name')}
      </div>
      <div>
        <label htmlFor="lead-phone" className={labelClass}>Mobile number *</label>
        <input id="lead-phone" name="phone" type="tel" inputMode="tel" required autoComplete="tel"
          placeholder="Your phone number" className="field"
          aria-invalid={Boolean(errors.phone)} aria-describedby={describedBy('phone')} />
        {errorFor('phone')}
      </div>
      <div>
        <label htmlFor="lead-email" className={labelClass}>Email</label>
        <input id="lead-email" name="email" type="email" autoComplete="email" className="field"
          aria-invalid={Boolean(errors.email)} aria-describedby={describedBy('email')} />
        {errorFor('email')}
      </div>
      <div>
        <label htmlFor="lead-service" className={labelClass}>Interested in</label>
        <select id="lead-service" name="service" defaultValue={defaultServiceId ?? ''} className="field">
          <option value="">Select a service</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>{service.title}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="lead-message" className={labelClass}>Tell us about your project</label>
        <textarea id="lead-message" name="message" rows={4} className="field"
          aria-invalid={Boolean(errors.message)} aria-describedby={describedBy('message')} />
        {errorFor('message')}
      </div>
      <div className="sm:col-span-2">
        <label className={cn('flex items-start gap-3 text-sm', tone === 'dark' ? 'text-white/80' : 'text-ink-soft')}>
          <input type="checkbox" name="consent" required className="mt-1 size-4 accent-brand"
            aria-invalid={Boolean(errors.consent)} aria-describedby={describedBy('consent')} />
          I agree to be contacted by phone, WhatsApp or email about my enquiry.
        </label>
        {errorFor('consent')}
      </div>
      <div className="sm:col-span-2">
        {state.status === 'error' && (
          <p role="alert" className={cn('mb-3 text-sm', tone === 'dark' ? 'text-white' : 'text-red-700')}>
            {state.message}
          </p>
        )}
        <button type="submit" disabled={pending} className={cn(tone === 'dark' ? 'btn-light' : 'btn-primary', 'w-full sm:w-auto')}>
          {pending ? 'Sending…' : 'Request a call'}
        </button>
      </div>
    </form>
  )
}
