/*
 * Lamp offers the King James Version as a separate download, and doesn't offer it in the UK.
 * This is the rule; `proxy.ts` applies it on every host, ahead of everything else it decides.
 *
 * The files are listed in kjv-releases.json and put in place by scripts/fetch-kjv.mjs. The
 * README's "The KJV download" explains both.
 */

const notOffered = new Set(['GB', 'IM', 'JE', 'GG'])

/** Well-formed codes that don't name one country, so they say no more than a missing one. */
const notACountry = new Set(['AP', 'EU', 'UK', 'XX', 'ZZ'])

/** Sent with every response under the path, refusals included. next.config.js repeats them. */
export const kjvHeaders = {
  'Cache-Control': 'private, no-store',
  'X-Robots-Tag': 'noindex, nofollow',
} as const

/**
 * Whether a request path names anything under /downloads/kjv, however it is spelled. The path
 * arrives as the client wrote it, and the host decodes it before it looks for a file: Vercel
 * serves /a/b.lamp for /a%2Fb%2Elamp and for /a\b.lamp. This errs towards yes: a path that
 * isn't the file gets a 404 anyway, after the country check.
 */
export function isKjvPath(pathname: string): boolean {
  let path = pathname
  for (let before = ''; before !== path; ) {
    before = path
    path = path.replace(/%([0-7][0-9a-f])/gi, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
  }
  const folders = path.toLowerCase().split(/[\\/]+/)
  const downloads = folders.indexOf('downloads')
  return downloads !== -1 && folders.includes('kjv', downloads)
}

/** Whether a path is a download's own address, the only spelling that is served. */
export function isKjvFile(pathname: string): boolean {
  return /^\/downloads\/kjv\/\d[\w-]*(\.[\w-]+)*\/KJV\.lamp$/.test(pathname)
}

/** Why a request from this country is refused, or null when it may have the file. */
export function kjvRefusal(country: string | null): { status: 403 | 451; message: string } | null {
  if (country === null || !/^[A-Z]{2}$/.test(country) || notACountry.has(country)) {
    return {
      status: 403,
      message: 'This download is not available because your country could not be determined.\n',
    }
  }
  if (notOffered.has(country)) {
    return { status: 451, message: 'Lamp does not offer this download in your country.\n' }
  }
  return null
}
