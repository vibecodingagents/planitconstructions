/** Narrows a Payload relationship value (id or populated doc) to the populated doc. */
export const asDoc = <T extends object>(value: number | string | T | null | undefined): T | null =>
  value && typeof value === 'object' ? value : null

/** Populated docs from a hasMany relationship, dropping unpopulated ids. */
export const asDocs = <T extends object>(values: (number | string | T)[] | null | undefined): T[] =>
  (values ?? []).filter((value): value is T => typeof value === 'object' && value !== null)
