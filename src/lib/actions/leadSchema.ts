import { z } from 'zod'

import { INDIAN_MOBILE_ERROR, normaliseIndianMobile } from '@/lib/validation'

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((value) => value || undefined)

export const leadSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name').max(100),
  phone: z
    .string()
    .trim()
    .refine((value) => normaliseIndianMobile(value) !== null, INDIAN_MOBILE_ERROR),
  email: z
    .string()
    .trim()
    .max(200)
    .optional()
    .refine((value) => !value || z.string().email().safeParse(value).success, 'Enter a valid email'),
  message: optionalText(2000),
  service: z
    .string()
    .optional()
    .transform((value) => (value && /^\d+$/.test(value) ? Number(value) : undefined)),
  sourcePage: optionalText(300),
  consent: z.literal('on', { errorMap: () => ({ message: 'Please agree so we can contact you' }) }),
})

export type LeadField = keyof z.input<typeof leadSchema>

export type LeadFormState =
  | { status: 'idle' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string; fieldErrors?: Partial<Record<LeadField, string>> }

/** Name of the honeypot input. Real visitors never see or fill it. */
export const HONEYPOT_FIELD = 'company_website'
