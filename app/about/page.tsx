import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { EmailLink } from '@/components/EmailLink'
import { OnThisPage, OnThisPageFolded } from '@/components/docs/OnThisPage'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Matthew Bennett on what he believes, why he made Lamp Bible, and how he thinks about AI in Bible study.',
}

const sections = [
  { id: 'who-i-am', title: 'Who I am' },
  { id: 'what-i-believe', title: 'What I believe' },
  { id: 'bible-teaching', title: 'Bible Teaching' },
  { id: 'why-i-made-lamp-bible', title: 'Why I made Lamp Bible' },
  { id: 'ai-as-a-tool', title: 'AI as a tool' },
  { id: 'get-in-touch', title: 'Get in touch' },
]

const link = 'font-medium text-accent underline-offset-4 hover:underline'

export default function About() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20 xl:grid xl:grid-cols-[minmax(0,1fr)_12rem] xl:gap-14">
        <div className="min-w-0 max-w-3xl">
          <header className="border-b border-line pb-8">
            <p className="text-sm font-medium text-accent">About</p>
            <h1 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">Why I made Lamp Bible</h1>
            <p className="mt-3 text-muted">Matthew Bennett</p>
          </header>

          <div className="mt-8 xl:hidden">
            <OnThisPageFolded items={sections} />
          </div>

          <div className="doc mt-12">
            <h2 id="who-i-am">Who I am</h2>
            <p>
              I’m Matthew Bennett. I’m a software developer and a Bible student, and I make Lamp
              Bible, which I started for my own reading and study, and to prepare the talks I give.
            </p>

            <h2 id="what-i-believe">What I believe</h2>
            <p>
              I’m a Christadelphian, and my beliefs are summed up in the Birmingham Amended Statement
              of Faith, which is the basis of fellowship of most Christadelphian ecclesias. I’ve{' '}
              <Link href="/about/statement-of-faith">reproduced it in full on this site</Link>, along
              with the proof passages for each clause.
            </p>
            <p>
              It’s easy to read a statement of faith as a set of positions an organisation has
              adopted, to be revised as the times change. The Birmingham Amended Statement of Faith
              isn’t that kind of document, or a record of what Christadelphians have decided: it sets
              down what the Bible teaches, clause by clause, with the passages behind each one, and it
              stands or falls by those passages. So if a clause is wrong, the way to show it is from
              scripture, and I’m always glad to discuss it.
            </p>
            <figure className="quote">
              <blockquote>
                <p>
                  “Make every effort to present yourself approved to God, an unashamed workman who
                  accurately handles the word of truth.”
                </p>
              </blockquote>
              <figcaption>2 Timothy 2:15</figcaption>
            </figure>

            <h2 id="bible-teaching">Bible Teaching</h2>
            <p>
              One of the modules bundled with Lamp Bible is{' '}
              <Link href="/docs/included-content">Bible Teaching</Link>. It’s a collection of fifty
              articles, with a summary of them all at the start. Each one sets out what scripture
              teaches on one subject across the whole Bible, with every point backed by passages. It’s
              licensed under CC BY-SA, so you’re free to share it.
            </p>
            <p>
              Scripture doesn’t give its teaching as a list of points, but across sixty-six books of
              history, law, poetry, prophecy and letters, completed in Jesus. Each article gathers that
              teaching into one place. And when a case is built from the whole of scripture like
              that, showing that one of its passages is weaker than the rest isn’t enough to overturn
              it.
            </p>
            <p>
              On the Mac, when you ask Reader Chat or a writing agent about a doctrine, or when a
              writing makes a doctrinal claim, the assistant is told to start from the matching
              article’s conclusion, unless you’ve hidden Bible Teaching from it. It cites the article by its
              title, never as what “Lamp teaches”. To call a conclusion wrong or weak, it has to offer
              a reading that accounts for every passage the article rests on, stays consistent with
              the other articles, contradicts no scripture and answers the article’s own reasons;
              otherwise the conclusion stands. Scripture still decides, though: an article
              only carries weight because of the passages behind it, and any alternative is judged by
              those same passages. Other AI apps you connect to your library are given the same rule.
            </p>

            <h2 id="why-i-made-lamp-bible">Why I made Lamp Bible</h2>
            <p>There were five things I wanted that no app I could find gave me together:</p>
            <ul>
              <li>
                Tools for working closely with the Bible’s own words: tapping a word in a tagged
                translation to open its entry in the <Link href="/docs/lexicons">lexicons</Link>, and
                seeing how a Hebrew or Greek word is translated, where it’s used and what it’s found
                with.
              </li>
              <li>
                My <Link href="/docs/writing">writing</Link> (notes and talks) right beside the
                passage, and slides made from it for <Link href="/docs/presenting">presenting</Link>{' '}
                from the Mac, with an iPhone or iPad as the remote.
              </li>
              <li>
                <Link href="/docs/ai">AI</Link> that can work with everything in my library — my
                translations, lexicons, notes and writing — for research, writing and presentations,
                through the AI plan I already pay for.
              </li>
              <li>
                The Bibles I own, imported as USFM, OSIS, Zefania, XML or SWORD{' '}
                <Link href="/docs/modules">modules</Link>, and anything else built into the documented{' '}
                <code>.lamp</code> format, all read together, rather than having to buy restrictively
                licensed content that only works in one provider’s app.
              </li>
              <li>
                Notes and highlights that don’t depend on a company keeping its service running, or on
                it not losing my data. So Lamp Bible keeps your library on your device, with no
                account; <Link href="/docs/sync">sync</Link> is optional, through your own iCloud Drive or
                WebDAV server, and you can{' '}
                <Link href="/docs/import-export">export your notes and writing</Link> to plain
                Markdown.
              </li>
            </ul>
            <p>
              And Lamp Bible is free. It always will be, and it will never have paid content or paid
              features. Paul explained to the Corinthians why he took nothing from them for his
              preaching, though he had every right to, and his reasoning is mine too:
            </p>
            <figure className="quote">
              <blockquote>
                <p>
                  “What then is my reward? That in preaching the gospel I may offer it free of charge,
                  and so not use up my rights in preaching it.”
                </p>
              </blockquote>
              <figcaption>1 Corinthians 9:18</figcaption>
            </figure>

            <h2 id="ai-as-a-tool">AI as a tool</h2>
            <p>
              I think of AI as a powerful tool, which means it needs to be used with care. That isn’t a
              new concern, either: nearly two and a half thousand years ago, Plato told the story of
              an Egyptian king who was shown the newly invented art of writing, and wasn’t impressed:
            </p>
            <figure className="quote">
              <blockquote>
                <p>
                  “this discovery of yours will create forgetfulness in the learners’ souls, because they
                  will not use their memories… they will appear to be omniscient and will generally know
                  nothing; they will be tiresome company, having the show of wisdom without the reality.”
                </p>
              </blockquote>
              <figcaption>Plato, <em>Phaedrus</em> 275a, translated by Benjamin Jowett</figcaption>
            </figure>
            <p>
              The king had a point, I think, about what happens to our minds when we stop using them.
              In a trial published in 2025, nearly a thousand high-school students practised maths,
              some of them with an AI tutor built on GPT-4. Those who had unrestricted access to it
              scored 17% lower on the exam, taken without it, than students who had practised without
              AI.
              Students whose version gave hints rather than answers did about as well as those who
              never had it, which suggests the harm came from letting the AI do the work.
              <sup>1</sup>
            </p>
            <p>And in 1943, C. S. Lewis wrote:</p>
            <figure className="quote">
              <blockquote>
                <p>
                  “Each new power won by man is a power over man as well. Each advance leaves him weaker as
                  well as stronger.”
                </p>
              </blockquote>
              <figcaption>C. S. Lewis, <em>The Abolition of Man</em>, chapter 3</figcaption>
            </figure>
            <p>
              With that in mind, I’ve tried to build AI into Lamp Bible so that it stays useful without
              taking over the work:
            </p>
            <ul>
              <li>
                AI is off until you turn it on, and Lamp Bible doesn’t sell AI or run an AI service. On
                the Mac you connect a plan you already have, and on iPhone and iPad, Apple Intelligence
                drafts reading plans on the device.
              </li>
              <li>
                Reader Chat can read your library but can’t edit anything in it. If you allow it, it can
                start a new writing from a conversation.
              </li>
              <li>
                If you turn on review marks, every passage an assistant changes in your writing stays
                marked until you’ve{' '}
                <Link href="/docs/ai#review">reviewed it</Link>. You can step through the changes,
                compare a passage with its original wording and restore it, or rewrite it yourself, and
                because the marks sync, you can review them on your iPhone or iPad too.
              </li>
              <li>
                On doctrine, the assistant is told to answer from scripture and from Bible Teaching’s
                articles, and to show you the passages.
              </li>
            </ul>
            <p>
              No machine will ever be wise, and no amount of knowledge will make us wise either. Job
              asks where wisdom is to be found, and gives the answer:
            </p>
            <figure className="quote">
              <blockquote>
                <p>
                  “Behold, the fear of the Lord, that is wisdom, and to turn away from evil is
                  understanding.”
                </p>
              </blockquote>
              <figcaption>Job 28:28</figcaption>
            </figure>

            <h2 id="get-in-touch">Get in touch</h2>
            <p>
              If you have a question about Lamp Bible, or about anything I’ve written here, please{' '}
              <EmailLink subject="About" className={link}>
                email me
              </EmailLink>
              . If you need help with the app, take a look at the{' '}
              <Link href="/support">Support</Link> page.
            </p>

            <p className="text-sm text-muted">
              Scripture quotations are from the Berean Standard Bible.
            </p>
            <p className="text-sm text-muted">
              1. Hamsa Bastani et al., “Generative AI without guardrails can harm learning: Evidence
              from high school mathematics,” <em>Proceedings of the National Academy of Sciences</em>{' '}
              122, no. 26 (2025), e2422633122.
            </p>
          </div>
        </div>

        <aside className="hidden xl:block">
          <div className="sticky top-24">
            <OnThisPage items={sections} />
          </div>
        </aside>
      </main>
      <SiteFooter />
    </>
  )
}
