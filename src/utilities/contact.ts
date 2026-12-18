/** tel: href for a display number such as "+91 72040 77007". */
export const telHref = (number: string): string => `tel:${number.replace(/[^\d+]/g, '')}`

/** wa.me link for a WhatsApp number in international format, with optional prefilled text. */
export const whatsappHref = (number: string, text?: string): string => {
  const digits = number.replace(/\D/g, '')
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}
