import { readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import type { MetadataRoute } from 'next'
import { site } from '@/lib/site'

export const dynamic = 'force-static'

/** Pages that aren't for finding by search: the prelaunch page, and the one that starts a download. */
const leftOut = new Set(['/coming-soon', '/download/mac'])

/** The address of a page's folder. A folder that isn't its own address stops the build. */
function address(folder: string) {
  if (/[[(@_]/.test(folder)) throw new Error(`app/sitemap.ts can't tell the address of app/${folder}`)
  return folder === '.' ? '/' : `/${folder}`
}

/** Every page under app/, read at build time, so a new one is listed without being added here. */
export default function sitemap(): MetadataRoute.Sitemap {
  return readdirSync(join(process.cwd(), 'app'), { recursive: true, encoding: 'utf8' })
    .filter((file) => /(^|\/)page\.tsx$/.test(file))
    .map((file) => address(dirname(file)))
    .filter((path) => !leftOut.has(path))
    .sort()
    .map((path) => ({ url: new URL(path, site.servedUrl).href }))
}
