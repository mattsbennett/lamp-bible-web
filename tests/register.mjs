/*
 * Lets Node's own test runner load the site's TypeScript: Node strips the types itself (22.18 or
 * later), and this finds the '@/' alias and the 'next/server' style of import. Next.js expects
 * AsyncLocalStorage as a global, which its own server sets.
 */
import { AsyncLocalStorage } from 'node:async_hooks'
import { registerHooks } from 'node:module'

globalThis.AsyncLocalStorage = AsyncLocalStorage

const root = new URL('../', import.meta.url)

registerHooks({
  resolve(specifier, context, next) {
    if (specifier.startsWith('@/')) return next(new URL(`${specifier.slice(2)}.ts`, root).href, context)
    if (specifier === 'next/server') return next('next/server.js', context)
    return next(specifier, context)
  },
})
