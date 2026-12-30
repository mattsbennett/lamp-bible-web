import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'
import testing from 'next/experimental/testing/server.js'
import { NextRequest } from 'next/server'
import nextConfig from '../next.config.js'
import { config, proxy } from '../proxy.ts'

const hosts = ['lampbible.com', 'www.lampbible.com']
const open = ['/support', '/privacy', '/privacy/apps', '/content-licences', '/software-licences', '/appcast.xml']
const closed = ['/download', '/download/mac', '/download/mac/latest', '/docs', '/docs/sync', '/support/other', '/supporting']

beforeEach(() => delete process.env.LAMP_LAUNCHED)

const ask = (path, host) => proxy(new NextRequest(`https://${host}${path}`, { headers: { host } }))

test('the gate sees every page', () => {
  for (const url of ['/', ...open, ...closed]) {
    assert.ok(testing.unstable_doesMiddlewareMatch({ config, nextConfig, url }), url)
  }
})

for (const host of hosts) {
  test(`${host}: pages the apps and the App Store listing link to are open before launch`, () => {
    for (const path of open) assert.equal(ask(path, host).headers.get('x-middleware-next'), '1', path)
  })

  test(`${host}: everything else goes to the coming-soon page until launch`, () => {
    for (const path of closed) {
      const response = ask(path, host)
      assert.equal(response.status, 307, path)
      assert.equal(new URL(response.headers.get('location')).pathname, '/', path)
    }
    assert.equal(new URL(ask('/', host).headers.get('x-middleware-rewrite')).pathname, '/coming-soon')
  })
}
