import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { AppStoreBadge } from '@/components/DownloadButtons'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: { absolute: `${site.name} — Coming soon` },
  description: 'A new Lamp Bible for iPhone, iPad and Mac is coming soon.',
}

/** What lampbible.com shows until launch; proxy.ts sends the front page here. */
export default function ComingSoon() {
  return (
    <main className="hero-glow flex min-h-dvh flex-col">
      <div className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-5 py-20 sm:px-8">
        <div className="flex items-center gap-3">
          <Image
            src="/lampicon.png"
            alt=""
            width={96}
            height={96}
            className="h-10 w-10 rounded-[22%] ring-1 ring-black/10 shadow-[0_8px_18px_-8px_rgba(28,18,8,0.5)]"
            priority
          />
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-accent">{site.name}</p>
        </div>
        <h1 className="mt-6 font-serif text-4xl leading-[1.1] tracking-tight sm:text-5xl">Coming soon.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          A new Lamp Bible for iPhone, iPad and Mac is on its way. Until then, the current version
          for iPhone and iPad is on the App Store.
        </p>
        <div className="mt-9">
          <AppStoreBadge priority />
        </div>
      </div>
      <footer className="mx-auto flex w-full max-w-2xl flex-wrap gap-x-6 gap-y-2 px-5 pb-10 text-sm text-muted sm:px-8">
        <Link href="/support" className="hover:text-ink">
          Support
        </Link>
        <Link href="/privacy" className="hover:text-ink">
          Privacy
        </Link>
        <Link href="/content-licences" className="hover:text-ink">
          Content licences
        </Link>
        <Link href="/software-licences" className="hover:text-ink">
          Software licences
        </Link>
      </footer>
    </main>
  )
}
