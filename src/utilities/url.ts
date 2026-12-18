const trim = (url: string): string => url.replace(/\/$/, '')

/** Absolute origin of the site, e.g. https://planitconstructions.in */
export const getServerSideURL = (): string =>
  trim(process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000')

/** Absolute URL for a site path or an already-absolute URL. */
export const absoluteURL = (pathOrUrl: string): string =>
  /^https?:\/\//.test(pathOrUrl) ? pathOrUrl : `${getServerSideURL()}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`

/** Same-origin media URLs become relative so next/image serves them as local images. */
export const mediaSrc = (url: string): string => {
  const origin = getServerSideURL()
  return url.startsWith(origin) ? url.slice(origin.length) || '/' : url
}
