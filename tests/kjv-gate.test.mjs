import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { beforeEach, test } from 'node:test'
import pageInfo from 'next/dist/build/analysis/get-page-static-info.js'
import routeMatcher from 'next/dist/shared/lib/router/utils/middleware-route-matcher.js'
import testing from 'next/experimental/testing/server.js'
import { NextRequest } from 'next/server'
import nextConfig from '../next.config.js'
import { config, proxy } from '../proxy.ts'

const { unstable_doesMiddlewareMatch, unstable_getResponseFromNextConfig } = testing

const file = '/downloads/kjv/3.1-1/KJV.lamp'
const hosts = ['lampbible.com', 'www.lampbible.com', 'lamp-bible-web.vercel.app', 'localhost:3000']
const requests = [
  { method: 'GET' },
  { method: 'HEAD' },
  { method: 'GET', range: 'bytes=0-99' },
  { method: 'HEAD', range: 'bytes=0-99' },
]

/** Other ways to write the path: every one Vercel or Next.js serves a public file for, and more. */
const spellings = [
  `${file}/`,
  `/${file}`,
  '/downloads//kjv/3.1-1/KJV.lamp',
  '/downloads/other/..%2Fkjv/3.1-1/KJV.lamp',
  '/downloads/%6Bjv/3.1-1/KJV.lamp',
  '/%64ownloads/kjv/3.1-1/KJV.lamp',
  '/downloads%2Fkjv%2F3.1-1%2FKJV.lamp',
  '/downloads%2fkjv%2f3.1-1%2fKJV%2Elamp',
  '/downloads/%256Bjv/3.1-1/KJV.lamp',
  '/downloads%5Ckjv%5C3.1-1%5CKJV.lamp',
  '/Downloads/KJV/3.1-1/kjv.LAMP',
  '/downloads/kjv',
  '/downloads/kjv/3.1-1',
  '/downloads/kjv/3.1-1/other.lamp',
  '/downloads/kjv/3.1-1/cover.png',
  '/downloads/%6Bjv/3.1-1/cover.png',
  '/downloads/kjv/x/3.1-1/KJV.lamp',
  '/_next/..%2Fdownloads/kjv/3.1-1/KJV.lamp',
  '/_next/%2e%2e%2fdownloads/kjv/3.1-1/KJV.lamp',
  '/_next/..%5Cdownloads%5Ckjv%5C3.1-1%5CKJV.lamp',
  '/_next/..%252Fdownloads/kjv/3.1-1/KJV.lamp',
  '/_next/static/..%2F..%2Fdownloads/kjv/3.1-1/KJV.lamp',
  '/_vercel/..%2Fdownloads/kjv/3.1-1/KJV.lamp',
  '/_vercel/..%5Cdownloads%5Ckjv%5C3.1-1%5CKJV.lamp',
]

/** A URL parser turns these into the file's own address before the proxy can see them. */
const sameAddress = [
  file,
  `${file}?x=1`,
  `${file}?x=.png`,
  '/downloads\\kjv\\3.1-1\\KJV.lamp',
  '/downloads/./kjv/3.1-1/KJV.lamp',
  '/_next/../downloads/kjv/3.1-1/KJV.lamp',
]

beforeEach(() => delete process.env.LAMP_LAUNCHED)

function ask(path, { host = hosts[0], country, method = 'GET', range } = {}) {
  const headers = { host }
  if (country !== undefined) headers['x-vercel-ip-country'] = country
  if (range) headers.range = range
  return proxy(new NextRequest(`https://${host}${path}`, { method, headers }))
}

function assertKeptPrivate(response) {
  assert.equal(response.headers.get('cache-control'), 'private, no-store')
  assert.match(response.headers.get('x-robots-tag'), /noindex/)
}

function assertServed(response) {
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('x-middleware-next'), '1')
  assertKeptPrivate(response)
}

function assertRefused(response, status) {
  assert.equal(response.status, status)
  assert.equal(response.headers.get('x-middleware-next'), null)
  assertKeptPrivate(response)
}

for (const launched of [undefined, '1']) {
  for (const host of hosts) {
    test(`${host}, ${launched ? 'launched' : 'before launch'}`, () => {
      if (launched) process.env.LAMP_LAUNCHED = launched
      for (const request of requests) {
        for (const country of ['GB', 'IM', 'JE', 'GG']) {
          assertRefused(ask(file, { host, country, ...request }), 451)
        }
        for (const country of [undefined, '', 'gb', 'G', 'GBR', 'US, GB', '1']) {
          assertRefused(ask(file, { host, country, ...request }), 403)
        }
        for (const country of ['AP', 'EU', 'UK', 'XX', 'ZZ']) {
          assertRefused(ask(file, { host, country, ...request }), 403)
        }
        for (const country of ['US', 'CA', 'IE', 'FR', 'AU']) {
          assertServed(ask(file, { host, country, ...request }))
        }
      }
    })
  }
}

test('every spelling of the path is refused by country, and only its own address is served', () => {
  for (const path of [...spellings, ...sameAddress]) {
    // With an origin, or a path that begins with // is read as a host name.
    assert.ok(unstable_doesMiddlewareMatch({ config, url: `https://${hosts[0]}${path}` }), path)
    for (const host of hosts) {
      assertRefused(ask(path, { host, country: 'GB' }), 451)
      assertRefused(ask(path, { host }), 403)
      if (sameAddress.includes(path)) assertServed(ask(path, { host, country: 'US' }))
      else assertRefused(ask(path, { host, country: 'US' }), 404)
    }
  }
})

test('a path with a backslash or .. runs the proxy, even under the folders it skips', () => {
  // The matcher itself, because Next.js's test helper tidies such a path before matching it.
  const matches = routeMatcher.getMiddlewareRouteMatcher(pageInfo.getMiddlewareMatchers(config.matcher, {}))
  for (const folder of ['_next', '_vercel']) {
    assert.ok(!matches(`/${folder}/a.js`, { headers: {} }, {}))
    for (const path of ['/../downloads/kjv/3.1-1/KJV.lamp', '/\\downloads\\kjv\\3.1-1\\KJV.lamp']) {
      assert.ok(matches(`/${folder}${path}`, { headers: {} }, {}), `/${folder}${path}`)
    }
  }
})

test('the plain address is matched without its own entry', () => {
  // So that adding lamp to the skipped extensions shows up here.
  assert.ok(unstable_doesMiddlewareMatch({ config: { matcher: config.matcher[0] }, url: file }))
})

test("the build's own files and images skip the proxy", () => {
  for (const url of ['/_next/static/chunks/0a1b_c-~2d.js', '/_next/image', '/_vercel/insights/script.js', '/art/x.svg']) {
    assert.ok(!unstable_doesMiddlewareMatch({ config, url }), url)
  }
})

test('every listed version has an address the gate serves', () => {
  const releases = JSON.parse(readFileSync(new URL('../lib/kjv-releases.json', import.meta.url), 'utf8'))
  for (const { version } of releases) {
    assertServed(ask(`/downloads/kjv/${version}/KJV.lamp`, { country: 'US' }))
  }
})

test('the refusals are short and plain', async () => {
  for (const country of ['GB', undefined]) {
    const response = ask(file, { country })
    assert.match(response.headers.get('content-type'), /^text\/plain/)
    assert.ok((await response.text()).length < 100)
  }
})

test('next.config.js keeps the file out of shared caches too', async () => {
  const response = await unstable_getResponseFromNextConfig({ url: `https://lampbible.com${file}`, nextConfig })
  assertKeptPrivate(response)
})

test('the rest of the site ignores the country', () => {
  const front = ask('/docs', { country: 'GB' })
  assert.equal(front.status, 307)
  const elsewhere = ask('/docs/modules/downloads', { host: 'lamp-bible-web.vercel.app', country: 'GB' })
  assert.equal(elsewhere.headers.get('x-middleware-next'), '1')
  assert.equal(elsewhere.headers.get('cache-control'), null)
})
