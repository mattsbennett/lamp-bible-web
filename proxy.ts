import { NextResponse, type NextRequest } from 'next/server'
import { site } from '@/lib/site'

/*
 * Until launch, lampbible.com shows only the coming-soon page. The pages the released apps
 * link to stay open: the privacy policy, the content and software licences, and the Mac's
 * update feed. The whole site is served on every other host (the project's vercel.app
 * address, a preview subdomain, a branch preview), where it is kept out of search engines.
 *
 * To launch, set LAMP_LAUNCHED=1 in the Vercel project and redeploy, or delete this file and
 * app/coming-soon.
 */

const publicHost = new URL(site.url).hostname
const publicHosts = new Set([publicHost, `www.${publicHost}`])

const openOnPublicHost = [
  /^\/coming-soon$/,
  /^\/privacy(\/.*)?$/,
  /^\/content-licences$/,
  /^\/software-licences$/,
  /^\/appcast\.xml$/,
]

export function proxy(request: NextRequest) {
  const host = (request.headers.get('host') ?? '').split(':')[0].toLowerCase()

  if (!publicHosts.has(host)) {
    const response = NextResponse.next()
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
    return response
  }

  if (process.env.LAMP_LAUNCHED === '1') return NextResponse.next()

  const { pathname } = request.nextUrl
  if (openOnPublicHost.some((path) => path.test(pathname))) return NextResponse.next()
  if (pathname === '/') return NextResponse.rewrite(new URL('/coming-soon', request.url))
  // Anything else on the public host, docs and downloads included, goes to the front page.
  return NextResponse.redirect(new URL('/', request.url), 307)
}

export const config = {
  // Everything but the build's own files and the images the coming-soon page shows.
  matcher: ['/((?!_next/|_vercel/|favicon\\.ico$|lampicon\\.png$|appstore\\.svg$).*)'],
}
