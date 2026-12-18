'use server'

import { headers } from 'next/headers'

import { leadNotification } from '@/lib/email/leadNotification'
import { getPayloadClient } from '@/lib/payload'
import { normaliseIndianMobile } from '@/lib/validation'
import { getServerSideURL } from '@/utilities/url'
import { HONEYPOT_FIELD, type LeadField, type LeadFormState, leadSchema } from './leadSchema'

const RATE_LIMIT = { maxLeads: 3, windowMinutes: 10 }

const clientIp = async (): Promise<string> => {
  const h = await headers()
  return (
    h.get('cf-connecting-ip') ??
    h.get('x-real-ip') ??
    h.get('x-forwarded-for')?.split(',')[0]?.trim() ??
    'unknown'
  )
}

/** Salted SHA-256 of the visitor IP, so raw IPs are never stored. */
const hashIp = async (ip: string): Promise<string> => {
  const bytes = new TextEncoder().encode(`${process.env.PAYLOAD_SECRET}:${ip}`)
  const digest = await crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, '0')).join('')
}

export async function submitLead(_prev: LeadFormState, formData: FormData): Promise<LeadFormState> {
  const success: LeadFormState = {
    status: 'success',
    message: 'Thank you! Our team will call you back shortly.',
  }

  // Bots fill every input. Pretend it worked so they learn nothing.
  if (String(formData.get(HONEYPOT_FIELD) ?? '').length > 0) return success

  const parsed = leadSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) {
    const fieldErrors: Partial<Record<LeadField, string>> = {}
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as LeadField
      fieldErrors[field] ??= issue.message
    }
    return { status: 'error', message: 'Please check the highlighted fields.', fieldErrors }
  }

  const payload = await getPayloadClient()
  const ipHash = await hashIp(await clientIp())
  const since = new Date(Date.now() - RATE_LIMIT.windowMinutes * 60_000).toISOString()
  const { totalDocs: recent } = await payload.count({
    collection: 'leads',
    where: { and: [{ ipHash: { equals: ipHash } }, { createdAt: { greater_than: since } }] },
  })
  if (recent >= RATE_LIMIT.maxLeads) {
    return {
      status: 'error',
      message: 'We have already received your request. Please wait a few minutes or call us directly.',
    }
  }

  const data = parsed.data
  const phone = `+91 ${normaliseIndianMobile(data.phone)}`

  try {
    const lead = await payload.create({
      collection: 'leads',
      depth: 1,
      data: {
        name: data.name,
        phone,
        email: data.email || undefined,
        message: data.message,
        service: data.service,
        sourcePage: data.sourcePage,
        consent: true,
        status: 'new',
        ipHash,
      },
    })

    const notifyTo = process.env.LEAD_NOTIFY_EMAIL
    if (notifyTo) {
      const service = lead.service && typeof lead.service === 'object' ? lead.service.title : undefined
      const email = leadNotification({
        name: lead.name,
        phone: lead.phone,
        email: lead.email ?? undefined,
        message: lead.message ?? undefined,
        serviceTitle: service,
        sourcePage: lead.sourcePage ?? undefined,
        adminUrl: `${getServerSideURL()}/admin/collections/leads/${lead.id}`,
      })
      // The lead is already saved; a mail outage must not show the visitor an error.
      await payload.sendEmail({ to: notifyTo, ...email }).catch((err: unknown) => {
        payload.logger.error({ err }, 'Lead notification email failed')
      })
    }
  } catch (err) {
    payload.logger.error({ err }, 'Saving lead failed')
    return { status: 'error', message: 'Something went wrong. Please call us or try again.' }
  }

  return success
}
