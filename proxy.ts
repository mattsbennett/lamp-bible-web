import { NextResponse, type NextRequest } from 'next/server'
import { isKjvFile, isKjvPath, kjvHeaders, kjvRefusal } from '@/lib/kjv-download'
import { site } from '@/lib/site'

/*
 * Until launch, lampbible.com shows only the coming-soon page. The pages the released apps and
 * the App Store listing link to stay open: support, the privacy policy, the content and software
 * licences, and the Mac's update feed. The whole site is served on every other host (the
 * project's vercel.app address, a preview subdomain, a branch preview), where it is kept out of
 * search engines.
 *
 * To launch, set LAMP_LAUNCHED=1 in the Vercel project and redeploy. Don't delete this file: it
 * also refuses the KJV download where Lamp doesn't offer it.
 */

const publicHost = new URL(site.url).hostname
const publicHosts = new Set([publicHost, `www.${publicHost}`])

const openOnPublicHost = [
  /^\/coming-soon$/,
  /^\/support$/,
  /^\/privacy(\/.*)?$/,
  /^\/content-licences$/,
  /^\/software-licences$/,
  /^\/appcast\.xml$/,
]

/*
 * The KJV download is open before launch and refused by country on every host. Vercel sets
 * x-vercel-ip-country from the visitor's address, over any value the client sends.
 */
function kjvDownload(request: NextRequest) {
  const refusal =
    kjvRefusal(request.headers.get('x-vercel-ip-country')) ??
    (isKjvFile(request.nextUrl.pathname) ? null : { status: 404, message: 'Not found.\n' })
  if (!refusal) return NextResponse.next({ headers: kjvHeaders })
  return new NextResponse(refusal.message, {
    status: refusal.status,
    headers: { ...kjvHeaders, 'Content-Type': 'text/plain; charset=utf-8' },
  })
}

export function proxy(request: NextRequest) {
  // First, so that no host and no launch setting can skip it.
  if (isKjvPath(request.nextUrl.pathname)) return kjvDownload(request)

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
  matcher: [
    // Everything but the build's own files and images, which the pages left open show too.
    // Never skip .lamp here: the KJV download's country check runs in this file.
    '/((?!_next/|_vercel/|.*\\.(?:ico|png|svg|jpg|jpeg|webp)$).*)',
    '/downloads/kjv/:path*',
    // A path that isn't written plainly could name anything, the build's folders included.
    '/(.*(?:%|\\\\|\\.\\.).*)',
  ],
}
