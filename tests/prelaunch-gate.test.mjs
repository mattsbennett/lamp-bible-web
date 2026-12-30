import assert from 'node:assert/strict'
import { beforeEach, test } from 'node:test'
import { NextRequest } from 'next/server'
import { proxy } from '../proxy.ts'

beforeEach(() => delete process.env.LAMP_LAUNCHED)

const ask = (path, host = 'www.lampbible.com') =>
  proxy(new NextRequest(`https://${host}${path}`, { headers: { host } }))

test('pages the apps and the App Store listing link to are open before launch', () => {
  for (const host of ['lampbible.com', 'www.lampbible.com']) {
    for (const path of ['/support', '/privacy', '/privacy/apps', '/content-licences', '/software-licences', '/appcast.xml']) {
      assert.equal(ask(path, host).headers.get('x-middleware-next'), '1', `${host}${path}`)
    }
  }
})

test('everything else goes to the coming-soon page until launch', () => {
  for (const path of ['/download', '/download/mac', '/download/mac/latest', '/docs', '/support/other', '/supporting']) {
    const response = ask(path)
    assert.equal(response.status, 307, path)
    assert.equal(new URL(response.headers.get('location')).pathname, '/', path)
  }
  assert.equal(new URL(ask('/').headers.get('x-middleware-rewrite')).pathname, '/coming-soon')
})
