import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { EmailLink } from '@/components/EmailLink'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Support',
  description: 'Get help with Lamp Bible on iPhone, iPad and Mac, or report a problem.',
}

/** The App Store listing's support page, open before launch: link only to pages open then too. */
export default function Support() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <header className="border-b border-line pb-8">
          <h1 className="font-serif text-3xl tracking-tight sm:text-4xl">Support</h1>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">
            Help with {site.name} on iPhone, iPad and Mac.
          </p>
        </header>

        <section aria-labelledby="email" className="mt-10 rounded-2xl border border-line bg-sunken p-6">
          <h2 id="email" className="font-serif text-2xl tracking-tight">Email us</h2>
          <p className="mt-3 leading-relaxed">
            Send questions, problems and suggestions to{' '}
            <EmailLink subject="Lamp Bible support" className="font-medium text-accent underline-offset-4 hover:underline" />.
          </p>
        </section>

        <div className="doc mt-12">
          <h2>Report a problem</h2>
          <p>It helps to include:</p>
          <ul>
            <li>what you were doing, what you expected and what happened instead</li>
            <li>your device, and its iOS, iPadOS or macOS version</li>
            <li>the version of {site.name} you have</li>
          </ul>
          <p>
            On a Mac, <strong>Help → Report a Problem</strong> starts a report for you. If you use
            GitHub, you can also open an issue for{' '}
            <a href={site.issuesUrl} target="_blank" rel="noopener noreferrer">iPhone and iPad</a> or{' '}
            <a href={site.macIssuesUrl} target="_blank" rel="noopener noreferrer">Mac</a>. Issues are
            public, so leave out anything private.
          </p>

          <h2>Privacy</h2>
          <p>
            {site.name} has no account and doesn’t send us your library, notes or reading. See{' '}
            <Link href="/privacy/apps">app privacy</Link>.
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
