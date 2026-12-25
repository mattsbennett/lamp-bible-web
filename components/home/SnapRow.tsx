'use client'

import { Children, type ReactNode, useEffect, useRef, useState } from 'react'

/**
 * A row of panels that scrolls sideways, a panel at a time, below the large-screen breakpoint,
 * with dots showing which panel is in view. From `lg` up the panels sit in a three-column grid
 * and the dots are hidden.
 *
 * The dots follow the row's real stops: where the last panels all fit at the end of the row,
 * the browser can't scroll a panel past the end, so those panels share the end stop and one dot.
 */
/** The index of the stop nearest a scroll position. */
function nearestStop(stops: number[], left: number) {
  let nearest = 0
  stops.forEach((stop, i) => {
    if (Math.abs(stop - left) < Math.abs(stops[nearest] - left)) nearest = i
  })
  return nearest
}

export function SnapRow({ label, children }: { label: string; children: ReactNode }) {
  const row = useRef<HTMLUListElement>(null)
  const count = Children.count(children)
  // Until the row is measured (and in the server's HTML), one stop per panel, so the dots take
  // their place from the start and nothing below them moves when they are measured.
  const [stops, setStops] = useState<number[] | null>(null)
  const [current, setCurrent] = useState(0)
  const shown = stops ?? Array.from({ length: count }, (_, i) => i)

  useEffect(() => {
    const el = row.current
    if (!el) return
    const list = el

    /** The scroll positions the row can rest at: each panel's start, clamped to the end. */
    function measure() {
      const max = list.scrollWidth - list.clientWidth
      if (max <= 0) {
        setStops([0])
        setCurrent(0)
        return
      }
      const padding = parseFloat(getComputedStyle(list).paddingLeft) || 0
      const found: number[] = []
      for (const child of Array.from(list.children) as HTMLElement[]) {
        const left = Math.min(max, Math.max(0, child.offsetLeft - list.offsetLeft - padding))
        if (!found.some((stop) => Math.abs(stop - left) < 8)) found.push(left)
      }
      const next = found.length ? found : [0]
      setStops(next)
      // After a resize the stops move, and there may be fewer of them: mark the one in view.
      setCurrent(nearestStop(next, list.scrollLeft))
    }

    measure()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    return () => observer.disconnect()
  }, [count])

  function onScroll() {
    const el = row.current
    if (!el || !stops || stops.length < 2) {
      setCurrent(0)
      return
    }
    setCurrent(nearestStop(stops, el.scrollLeft))
  }

  function go(index: number) {
    const el = row.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = reduce ? 'auto' : 'smooth'
    if (stops) {
      el.scrollTo({ left: stops[index] ?? 0, behavior })
    } else {
      const target = el.children[index] as HTMLElement | undefined
      target?.scrollIntoView({ behavior, block: 'nearest', inline: 'start' })
    }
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
      {count > 1 && (
        <div className="mt-3 flex h-10 justify-center lg:hidden">
          {shown.length > 1 &&
            shown.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show panel ${i + 1} of ${shown.length}`}
                aria-current={i === current ? 'true' : undefined}
                className="group flex h-10 min-w-10 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[var(--accent)]"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2 rounded-full transition-all motion-reduce:transition-none ${
                    i === current
                      ? 'w-6 bg-[var(--accent)]'
                      : 'w-2 bg-[var(--text-faint)] group-hover:bg-[var(--text-muted)]'
                  }`}
                />
              </button>
            ))}
        </div>
      )}
    </div>
  )
}
