/** Normalises an Indian mobile number to its 10 digits, or returns null when invalid. */
export const normaliseIndianMobile = (input: string): string | null => {
  const digits = input.replace(/[\s\-().]/g, '')
  const match = /^(?:\+?91|0)?([6-9]\d{9})$/.exec(digits)
  return match ? match[1] : null
}

export const INDIAN_MOBILE_ERROR = 'Enter a valid 10-digit Indian mobile number'
