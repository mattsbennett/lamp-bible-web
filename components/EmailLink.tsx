'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { site } from '@/lib/site'

const [user, domain] = site.email.split('@')

/**
 * The contact address as a link, written out as readers expect it. The page's HTML never holds
 * it whole: a hidden decoy sits between its two halves, so a scraper that strips the tags reads
 * a wrong address, and one reading the markup finds none. Hidden text is neither shown, read
 * aloud nor copied, so a reader sees, hears and copies the real address. The mailto link is made
 * in the browser.
 */
export function EmailLink({
  subject,
  className,
  children,
}: {
  subject?: string
  className?: string
  children?: ReactNode
}) {
  const link = useRef<HTMLAnchorElement>(null)
  useEffect(() => {
    link.current?.setAttribute('href', `mailto:${site.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`)
  }, [subject])
  return (
    <a ref={link} className={className}>
      {children ?? (
        <>
          {user}
          <span className="hidden">.nospam</span>@{domain}
        </>
      )}
    </a>
  )
}
