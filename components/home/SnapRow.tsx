'use client'

import { Children, type ReactNode, useRef, useState } from 'react'

/**
 * A row of panels that scrolls sideways, a panel at a time, below the large-screen breakpoint,
 * with dots showing which panel is in view. From `lg` up the panels sit in a three-column grid
 * and the dots are hidden.
 */
export function SnapRow({ label, children }: { label: string; children: ReactNode }) {
  const row = useRef<HTMLUListElement>(null)
  const [current, setCurrent] = useState(0)
  const count = Children.count(children)

  function onScroll() {
    const el = row.current
    if (!el) return
    const first = el.firstElementChild as HTMLElement | null
    if (!first) return
    const step = first.offsetWidth + parseFloat(getComputedStyle(el).columnGap || '0')
    const max = el.scrollWidth - el.clientWidth
    // At the end of the row the last panel may not reach the start edge, so treat the end as last.
    const index = el.scrollLeft >= max - 4 ? count - 1 : Math.round(el.scrollLeft / step)
    setCurrent(Math.min(count - 1, Math.max(0, index)))
  }

  function go(index: number) {
    const el = row.current
    const target = el?.children[index] as HTMLElement | undefined
    if (el && target) el.scrollTo({ left: target.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: 'smooth' })
  }

  return (
    <div>
      <ul
        ref={row}
        onScroll={onScroll}
        aria-label={label}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
      <div className="mt-5 flex justify-center gap-2.5 lg:hidden">
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show panel ${i + 1} of ${count}`}
            aria-current={i === current ? 'true' : undefined}
            className={`h-2 rounded-full transition-all ${
              i === current ? 'w-6 bg-accent' : 'w-2 bg-[var(--line-strong)] hover:bg-[var(--text-faint)]'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
