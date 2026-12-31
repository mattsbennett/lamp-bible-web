import type { Metadata } from 'next'
import { Fragment, type ReactNode } from 'react'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { OnThisPage } from '@/components/docs/OnThisPage'
import { commandmentsOfChrist, doctrinesToBeRejected, foundation, truthToBeReceived, type Clause } from './basf'

export const metadata: Metadata = {
  title: 'Statement of Faith',
  description:
    'The Birmingham Amended Statement of Faith, the Christadelphian basis of fellowship, as the traditional printed edition gives it.',
}

const parts = [
  { id: 'truth-to-be-received', title: 'Truth to be received', count: 'The Foundation and 30 clauses' },
  { id: 'doctrines-to-be-rejected', title: 'Doctrines to be rejected', count: '35 doctrines' },
  { id: 'commandments-of-christ', title: 'The commandments of Christ', count: '53 commandments' },
]

/** A clause's text, with the words the booklet sets in italics (between asterisks) in italics. */
function Words({ text }: { text: string }) {
  return text.split('*').map((piece, index) => (index % 2 === 1 ? <em key={index}>{piece}</em> : piece))
}

function PartHeading({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="scroll-mt-28 border-t border-line pt-10 font-serif text-[1.6rem] leading-tight tracking-tight">
      {children}
    </h2>
  )
}

/**
 * A list of references that wraps only between them, so that no reference ("1 Corinthians
 * 8:4-6") breaks across lines.
 */
function References({ refs }: { refs: string }) {
  const items = refs.split('; ')
  return items.map((item, index) => (
    <Fragment key={index}>
      <span className="whitespace-nowrap">
        {item}
        {index < items.length - 1 ? ';' : ''}
      </span>
      {index < items.length - 1 ? ' ' : ''}
    </Fragment>
  ))
}

/**
 * A clause of the truth to be received, with its references under it. Its numeral sits in the
 * margin, or above it on a phone; the Foundation's name always sits above it.
 */
function ClauseItem({ clause, named }: { clause: Clause; named?: boolean }) {
  const label = 'font-serif text-[0.95rem] tracking-wide text-accent'
  return (
    <li className="sm:grid sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-x-5">
      {named ? (
        <span className="hidden sm:block" />
      ) : (
        <span className={`mb-1 block sm:mb-0 sm:pt-[0.15rem] sm:text-right ${label}`}>{clause.label}</span>
      )}
      <div className="min-w-0">
        {named && <p className={`mb-1 [font-variant:small-caps] ${label}`}>{clause.label}</p>}
        <p className="leading-relaxed">
          <Words text={clause.text} />
        </p>
        {clause.refs && (
          <p className="mt-2 text-[0.8rem] leading-relaxed text-muted">
            <References refs={clause.refs} />
          </p>
        )}
        {clause.note && <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">{clause.note}</p>}
      </div>
    </li>
  )
}

/**
 * A numbered doctrine or commandment; a commandment's references stay in brackets, as printed,
 * and a note on the wording sits under the entry.
 */
function NumberedItem({ item }: { item: Clause }) {
  return (
    <li className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-x-5">
      <span className="pt-[0.1rem] text-right text-sm tabular-nums text-muted">{item.label}</span>
      <div className="min-w-0">
        <p className="leading-relaxed">
          <Words text={item.text} />
          {item.refs && (
            <>
              {' '}
              <span className="text-[0.8rem] text-muted">
                (<References refs={item.refs} />)
              </span>
              .
            </>
          )}
        </p>
        {item.note && <p className="mt-1.5 text-[0.8rem] leading-relaxed text-muted">{item.note}</p>}
      </div>
    </li>
  )
}

export default function StatementOfFaith() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20 xl:grid xl:grid-cols-[minmax(0,1fr)_12rem] xl:gap-14">
        <div className="min-w-0 max-w-3xl">
          <header>
            <p className="text-sm font-medium text-accent">
              <Link href="/about" className="underline-offset-4 hover:underline">
                About the author
              </Link>
            </p>
            <h1 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">
              The Birmingham Amended Statement of Faith
            </h1>
            <p className="mt-4 max-w-[38rem] text-lg leading-relaxed text-muted">
              The Birmingham Amended Statement of Faith is the basis of fellowship of most
              Christadelphian ecclesias. It is in three parts: the truth to be received, the
              doctrines to be rejected, and the commandments of Christ. The Foundation paragraph was
              added in 1886, and clause XXIV was amended in January 1898, which gave the statement
              its name. The text here follows the traditional printed edition, except where a note
              says otherwise.
            </p>
          </header>

          <nav aria-label="Parts of the statement" className="mt-8 rounded-2xl border border-line bg-sunken p-5 sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Contents</p>
            <ol role="list" className="mt-3 space-y-2">
              {parts.map((part) => (
                <li key={part.id} className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <a href={`#${part.id}`} className="font-medium text-accent underline-offset-4 hover:underline">
                    {part.title}
                  </a>
                  <span className="text-sm text-muted">{part.count}</span>
                </li>
              ))}
            </ol>
          </nav>

          <section aria-labelledby="truth-to-be-received" className="mt-12">
            <PartHeading id="truth-to-be-received">Truth to be received</PartHeading>
            <ol role="list" className="mt-8 space-y-7">
              <ClauseItem clause={foundation} named />
              {truthToBeReceived.map((clause) => (
                <ClauseItem key={clause.label} clause={clause} />
              ))}
            </ol>
          </section>

          <section aria-labelledby="doctrines-to-be-rejected" className="mt-16">
            <PartHeading id="doctrines-to-be-rejected">Doctrines to be rejected</PartHeading>
            <ol role="list" className="mt-8 space-y-3">
              {doctrinesToBeRejected.map((item) => (
                <NumberedItem key={item.label} item={item} />
              ))}
            </ol>
          </section>

          <section aria-labelledby="commandments-of-christ" className="mt-16">
            <PartHeading id="commandments-of-christ">The commandments of Christ</PartHeading>
            <ol role="list" className="mt-8 space-y-3">
              {commandmentsOfChrist.map((item) => (
                <NumberedItem key={item.label} item={item} />
              ))}
            </ol>
          </section>
        </div>

        <aside className="hidden xl:block">
          <div className="sticky top-24">
            <OnThisPage items={parts} />
          </div>
        </aside>
      </main>
      <SiteFooter />
    </>
  )
}
