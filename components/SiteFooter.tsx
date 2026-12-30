import Image from 'next/image'
import Link from 'next/link'
import { downloadPaths, hasMacDownload, macLabel, site } from '@/lib/site'
import { EmailLink } from '@/components/EmailLink'

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-sunken">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-4">
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <Image src="/lampflame.svg" alt="" width={13} height={26} />
            <span className="font-serif text-lg">{site.name}</span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Your word is a lamp to my feet and a light to my path.
            <span className="mt-1 block text-faint">Psalm 119:105</span>
          </p>
        </div>

        <FooterColumn title="App">
          <FooterLink href="/#features">Features</FooterLink>
          <FooterLink href="/#ai">AI features</FooterLink>
          <FooterLink href="/#modules">Module system</FooterLink>
          <FooterLink href={downloadPaths.page}>Download</FooterLink>
          {hasMacDownload && <FooterLink href={downloadPaths.mac}>{macLabel}</FooterLink>}
          <FooterLink href={site.appStoreUrl} external>
            App Store
          </FooterLink>
        </FooterColumn>

        <FooterColumn title="Documentation">
          <FooterLink href="/docs/getting-started">Getting started</FooterLink>
          <FooterLink href="/docs/modules">Modules</FooterLink>
          <FooterLink href="/docs/modules/building">Building a .lamp file</FooterLink>
          <FooterLink href="/docs/sync">Sync &amp; backup</FooterLink>
        </FooterColumn>

        <FooterColumn title="Support">
          <FooterLink href="/support">Get help</FooterLink>
          <FooterLink href={site.issuesUrl} external>
            Report an issue
          </FooterLink>
          <FooterLink href="/docs/modules/downloads">Module downloads</FooterLink>
          <FooterLink href="/privacy/apps">App privacy</FooterLink>
          <FooterLink href="/privacy/website">Website privacy</FooterLink>
          <FooterLink href="/content-licences">Content licences</FooterLink>
          <FooterLink href="/software-licences">Software licences</FooterLink>
        </FooterColumn>
      </div>

      <div className="border-t border-line px-5 py-5 text-center text-xs text-faint sm:px-8">
        © {new Date().getFullYear()} {site.name}. Contact: <EmailLink className="hover:text-ink" />
      </div>
    </footer>
  )
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-faint">{title}</h3>
      <ul className="mt-3.5 space-y-2 text-sm">{children}</ul>
    </div>
  )
}

function FooterLink({
  href,
  external,
  children,
}: {
  href: string
  external?: boolean
  children: React.ReactNode
}) {
  return (
    <li>
      {external ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted transition-colors hover:text-ink"
        >
          {children}
        </a>
      ) : (
        <Link href={href} className="text-muted transition-colors hover:text-ink">
          {children}
        </Link>
      )}
    </li>
  )
}
