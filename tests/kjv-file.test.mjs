import assert from 'node:assert/strict'
import { execFileSync, spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { afterEach, beforeEach, test } from 'node:test'
import { fileURLToPath } from 'node:url'
import { fetchKjv } from '../scripts/fetch-kjv.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const stored = Buffer.from('stands in for the module')
const release = {
  version: '0-test',
  bytes: stored.length,
  sha256: createHash('sha256').update(stored).digest('hex'),
}
const production = { VERCEL_ENV: 'production', BLOB_STORE_ID: 'store_abc', VERCEL_OIDC_TOKEN: 'oidc' }

let publicDir
let asked
beforeEach(() => {
  publicDir = mkdtempSync(join(tmpdir(), 'lamp-kjv-'))
  asked = []
})
afterEach(() => rmSync(publicDir, { recursive: true, force: true }))

function run({ releases = [release], env = production, answer = () => new Response(stored) } = {}) {
  const fetch = async (url, options) => {
    asked.push({ url, authorization: options.headers.Authorization })
    return answer()
  }
  return fetchKjv({ releases, env, publicDir, fetch, log: () => {} })
}

const placed = (version = release.version) => join(publicDir, 'downloads/kjv', version, 'KJV.lamp')

test('a production deploy puts every listed version in place', async () => {
  await run({ releases: [release, { ...release, version: '0-test.2' }] })
  assert.deepEqual(readFileSync(placed()), stored)
  assert.deepEqual(readFileSync(placed('0-test.2')), stored)
  assert.deepEqual(asked[0], {
    url: 'https://abc.private.blob.vercel-storage.com/KJV-0-test.lamp',
    authorization: 'Bearer oidc',
  })
})

test('a read-write token does when there is no OIDC token', async () => {
  const token = 'vercel_blob_rw_abc_secret'
  await run({ env: { VERCEL_ENV: 'production', BLOB_READ_WRITE_TOKEN: token } })
  assert.deepEqual(asked[0], {
    url: 'https://abc.private.blob.vercel-storage.com/KJV-0-test.lamp',
    authorization: `Bearer ${token}`,
  })
})

test('a wrong hash or size fails the build and leaves no file', async () => {
  const altered = Buffer.from(stored)
  altered[0] ^= 1
  await assert.rejects(run({ answer: () => new Response(altered) }), /SHA-256/)
  assert.ok(!existsSync(placed()))
  await assert.rejects(run({ answer: () => new Response(stored.subarray(1)) }), /bytes/)
  assert.ok(!existsSync(placed()))
})

test('a production deploy fails without the store or the file', async () => {
  await assert.rejects(run({ env: { VERCEL_ENV: 'production' } }), /Blob store/)
  await assert.rejects(run({ answer: () => new Response('', { status: 404 }) }), /404/)
})

test('a build that cannot tell its environment fails when it could be production', async () => {
  const signs = [
    { VERCEL: '1' },
    { VERCEL_OIDC_TOKEN: 'oidc' },
    { BLOB_STORE_ID: 'store_abc' },
    { BLOB_READ_WRITE_TOKEN: 'vercel_blob_rw_abc_secret' },
  ]
  for (const env of signs) await assert.rejects(run({ env }), /VERCEL_ENV/)
  assert.deepEqual(asked, [])
  await run({ env: signs[0], releases: [] })
})

test('a build never keeps files from an earlier one', async () => {
  const leave = () => {
    mkdirSync(dirname(placed('old')), { recursive: true })
    writeFileSync(placed('old'), 'old')
  }
  leave()
  await run({ releases: [] })
  assert.ok(!existsSync(placed('old')))
  leave()
  await run({ env: {} })
  assert.ok(!existsSync(placed('old')))
  leave()
  await assert.rejects(run({ releases: [release, { ...release, version: '0-test.2', bytes: 1 }] }))
  assert.ok(!existsSync(placed('old')))
  assert.ok(!existsSync(placed()))
})

test('any other build carries on without the file', async () => {
  for (const VERCEL_ENV of ['preview', 'development']) await run({ env: { ...production, VERCEL_ENV } })
  await run({ env: {} })
  assert.deepEqual(asked, [])
  assert.ok(!existsSync(placed()))
})

test('an empty list means not offered yet, in production too', async () => {
  await run({ releases: [] })
  assert.deepEqual(asked, [])
})

test('an unfinished entry stops every build', async () => {
  const unfinished = [
    { sha256: '0'.repeat(64) },
    { sha256: 'PLACEHOLDER' },
    { sha256: null },
    { bytes: 0 },
    { bytes: null },
    { version: '' },
    { version: 'PLACEHOLDER' },
    { version: '1/../../x' },
    { version: '1..' },
  ]
  for (const change of unfinished) {
    for (const env of [production, {}]) {
      await assert.rejects(run({ releases: [{ ...release, ...change }], env }), /kjv-releases\.json/)
    }
  }
  assert.deepEqual(asked, [])
})

test('the list in the repo is finished, and its script runs on its own', () => {
  // In a copy, because the script clears its checkout's public/downloads/kjv.
  const copy = join(publicDir, 'copy')
  for (const file of ['scripts/fetch-kjv.mjs', 'lib/kjv-releases.json']) {
    mkdirSync(join(copy, dirname(file)), { recursive: true })
    copyFileSync(join(root, file), join(copy, file))
  }
  const link = join(publicDir, 'checkout')
  symlinkSync(copy, link)
  for (const checkout of [copy, link]) {
    const { status, stdout, stderr } = spawnSync(process.execPath, [join(checkout, 'scripts/fetch-kjv.mjs')], {
      env: { PATH: process.env.PATH },
      encoding: 'utf8',
    })
    assert.equal(status, 0, stderr)
    assert.match(stdout, /not offered yet|left out/)
  }
})

test('nothing under public/downloads is committed, and git ignores it', () => {
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' })
  assert.equal(git('ls-files', '--', 'public/downloads'), '')
  assert.match(git('check-ignore', 'public/downloads/kjv/1/KJV.lamp'), /KJV\.lamp/)
})
