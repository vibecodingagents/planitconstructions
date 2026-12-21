import type { EmailAdapter, SendEmailOptions } from 'payload'

/** Sends a raw MIME message through the Worker's Cloudflare Email Routing binding (see custom-worker.js). */
export type CloudflareMailer = { send: (from: string, to: string, raw: string) => Promise<void> }

type Options = { mailer: CloudflareMailer; defaultFromAddress: string; defaultFromName: string }

const base64Lines = (value: string): string =>
  (Buffer.from(value, 'utf8').toString('base64').match(/.{1,76}/g) ?? []).join('\r\n')

const encodeHeader = (value: string): string => `=?UTF-8?B?${Buffer.from(value, 'utf8').toString('base64')}?=`

const addressOf = (value: SendEmailOptions['to']): string => {
  const first = Array.isArray(value) ? value[0] : value
  if (!first) throw new Error('Email has no recipient')
  return typeof first === 'string' ? first : first.address
}

const bodyOf = (value: SendEmailOptions['html']): string => (typeof value === 'string' ? value : '')

/** Payload email adapter for Cloudflare Email Routing. It can only deliver to verified destination addresses. */
export const cloudflareEmailAdapter =
  ({ mailer, defaultFromAddress, defaultFromName }: Options): EmailAdapter =>
  () => ({
    name: 'cloudflare-email-routing',
    defaultFromAddress,
    defaultFromName,
    sendEmail: async (message) => {
      const to = addressOf(message.to)
      const boundary = `planit-${crypto.randomUUID()}`
      const part = (type: string, content: string): string =>
        [`--${boundary}`, `Content-Type: ${type}; charset=UTF-8`, 'Content-Transfer-Encoding: base64', '', base64Lines(content)].join('\r\n')
      const raw = [
        `From: ${encodeHeader(defaultFromName)} <${defaultFromAddress}>`,
        `To: <${to}>`,
        `Subject: ${encodeHeader(message.subject ?? '')}`,
        `Message-ID: <${crypto.randomUUID()}@${defaultFromAddress.split('@')[1]}>`,
        `Date: ${new Date().toUTCString()}`,
        'MIME-Version: 1.0',
        `Content-Type: multipart/alternative; boundary="${boundary}"`,
        '',
        part('text/plain', bodyOf(message.text)),
        part('text/html', bodyOf(message.html)),
        `--${boundary}--`,
        '',
      ].join('\r\n')
      await mailer.send(defaultFromAddress, to, raw)
    },
  })
