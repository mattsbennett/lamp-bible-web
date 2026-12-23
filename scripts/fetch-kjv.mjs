#!/usr/bin/env node
/**
 * Puts the KJV download in public/downloads/kjv/<version>/KJV.lamp before a production build.
 *
 * lib/kjv-releases.json lists the files the site serves: `version`, `bytes` and `sha256` for
 * each. They live in a private Vercel Blob store as KJV-<version>.lamp, never in git.
 *
 *   - An empty list means the download isn't offered yet. Nothing is fetched.
 *   - A production deploy (VERCEL_ENV=production) must end up with every file, exactly as
 *     listed, or the build fails and the site stays as it was.
 *   - A preview or a local build carries no file, says so, and carries on.
 *   - A build on Vercel, or with access to the store, that isn't told which environment it is
 *     for fails, because it could be production.
 *
 * Files left by an earlier build are always removed first.
 *
 * It uses the variables Vercel sets when the store is connected to the project: BLOB_STORE_ID
 * with the build's own VERCEL_OIDC_TOKEN, or else BLOB_READ_WRITE_TOKEN.
 */

import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const webRepo = resolve(dirname(fileURLToPath(import.meta.url)), '..')

/** Stops on anything but a finished entry, so a placeholder can't reach a build. */
function checkList(releases) {
  if (!Array.isArray(releases)) throw new Error('lib/kjv-releases.json must hold a list')
  for (const { version, bytes, sha256 } of releases) {
    if (typeof version !== 'string' || !/^\d[\w-]*(\.[\w-]+)*$/.test(version)) {
      throw new Error(`lib/kjv-releases.json: "${version}" is not a version`)
    }
    if (!Number.isInteger(bytes) || bytes <= 0) {
      throw new Error(`lib/kjv-releases.json: ${version} needs its size in bytes`)
    }
    if (typeof sha256 !== 'string' || !/^[0-9a-f]{64}$/.test(sha256) || /^(.)\1*$/.test(sha256)) {
      throw new Error(`lib/kjv-releases.json: ${version} needs its real SHA-256, in lower case`)
    }
  }
}

/** Vercel sets VERCEL_ENV only while the project exposes system environment variables. */
function isProduction(env) {
  if (env.VERCEL_ENV === 'production') return true
  if (env.VERCEL_ENV === 'preview' || env.VERCEL_ENV === 'development') return false
  if (env.VERCEL || env.VERCEL_OIDC_TOKEN || env.BLOB_STORE_ID || env.BLOB_READ_WRITE_TOKEN) {
    throw new Error(
      'VERCEL_ENV is missing. Turn on "Enable access to System Environment Variables" in the Vercel project'
    )
  }
  return false
}

function storeAccess(env) {
  if (env.BLOB_STORE_ID && env.VERCEL_OIDC_TOKEN) {
    return { store: env.BLOB_STORE_ID.replace(/^store_/, ''), token: env.VERCEL_OIDC_TOKEN }
  }
  // vercel_blob_rw_<store id>_<secret>
  const store = env.BLOB_READ_WRITE_TOKEN?.split('_')[3]
  if (store) return { store, token: env.BLOB_READ_WRITE_TOKEN }
  throw new Error(
    'no access to the Blob store. Connect it to this project for Production, which sets BLOB_STORE_ID'
  )
}

export async function fetchKjv({ releases, env, publicDir, fetch = globalThis.fetch, log = console.log }) {
  const folder = join(publicDir, 'downloads/kjv')
  rmSync(folder, { recursive: true, force: true })

  checkList(releases)
  if (releases.length === 0) {
    log('KJV download: not offered yet (lib/kjv-releases.json is empty)')
    return
  }
  if (!isProduction(env)) {
    log('KJV download: left out, because only a production deploy carries it')
    return
  }

  const { store, token } = storeAccess(env)
  const files = []
  for (const { version, bytes, sha256 } of releases) {
    const name = `KJV-${version}.lamp`
    const response = await fetch(`https://${store}.private.blob.vercel-storage.com/${name}`, {
      headers: { Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(120_000),
    })
    if (!response.ok) throw new Error(`the Blob store answered ${response.status} for ${name}`)

    const file = Buffer.from(await response.arrayBuffer())
    if (file.length !== bytes) {
      throw new Error(`${name} is ${file.length} bytes, but the list says ${bytes}`)
    }
    const found = createHash('sha256').update(file).digest('hex')
    if (found !== sha256) throw new Error(`${name} has SHA-256 ${found}, but the list says ${sha256}`)
    files.push({ version, file })
  }

  // Only once they are all right, so a failed build leaves none behind.
  for (const { version, file } of files) {
    mkdirSync(join(folder, version), { recursive: true })
    writeFileSync(join(folder, version, 'KJV.lamp'), file)
    log(`KJV download: ${version} in place, ${file.length} bytes, SHA-256 as listed`)
  }
}

// Through realpath, because a checkout reached by a symlink would otherwise do nothing, silently.
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  try {
    await fetchKjv({
      releases: JSON.parse(readFileSync(join(webRepo, 'lib/kjv-releases.json'), 'utf8')),
      env: process.env,
      publicDir: join(webRepo, 'public'),
    })
  } catch (error) {
    console.error(`KJV download: ${error.message}`)
    process.exit(1)
  }
}
