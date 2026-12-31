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
              I’m Matthew Bennett, and I make Lamp Bible. I started it for my own reading, study and
              speaking. This page says what I believe, why the app exists, and how I think AI should be
              used in Bible study.
            </p>

            <h2 id="what-i-believe">What I believe</h2>
            <p>
              I’m a Christadelphian. My beliefs are summed up in the Birmingham Amended Statement of
              Faith, the basis of fellowship of most Christadelphian ecclesias. It’s{' '}
              <Link href="/about/statement-of-faith">reproduced in full on this site</Link>, with the
              passages each clause rests on.
            </p>
            <p>
              A statement of faith can read like a set of positions an organisation has adopted, to be
              revised as the times change. I don’t read this one that way. It isn’t a record of what
              Christadelphians have decided. It sets down what the Bible teaches, clause by clause, with
              the passages behind each clause, and it stands or falls by those passages. The{' '}
              <a href="https://christadelphia.org/basf.php" target="_blank" rel="noopener noreferrer">
                editor’s note on christadelphia.org
              </a>{' '}
              makes the same point. If a clause is wrong, the way to show it is from scripture, and I’m
              always glad to talk about it.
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
              The same conviction shaped one of the modules bundled with Lamp Bible.{' '}
              <Link href="/docs/included-content">Bible Teaching</Link> is fifty articles, each a
              compiled account of what scripture teaches on one subject across the whole Bible, with
              every point backed by passages. A summary of them comes first. It’s licensed under CC
              BY-SA, so you can share it freely.
            </p>
            <p>
              Scripture doesn’t list its teaching as points. It gives it through sixty-six books of
              history, law, poetry, prophecy and letters, completed in Jesus. An article gathers that
              teaching into one place. A synthesis like that isn’t overturned by showing that one of its
              passages is weaker than the rest.
            </p>
            <p>
              That’s how Lamp Bible’s AI features treat it. On the Mac, when you ask Reader Chat or a
              writing agent about a doctrine, or a writing makes a doctrinal claim, the assistant starts
              from the matching article’s conclusion, when Bible Teaching is installed and the assistant
              can read your modules. It cites the article by its title, never as what
              “Lamp teaches”. It may call a conclusion wrong or weak only if it offers a reading that
              accounts for every passage the article rests on, stays consistent with the other
              articles, contradicts no scripture, and answers the article’s own reasons. Without that,
              the conclusion stands. Scripture still decides: an article’s standing comes from its
              passages, and any alternative is judged by the same passages. Other AI apps you connect
              to your library get the same rule.
            </p>

            <h2 id="why-i-made-lamp-bible">Why I made Lamp Bible</h2>
            <p>I wanted five things that no app I could find gave me together.</p>
            <ul>
              <li>
                <strong>Better tools for the Bible’s own words.</strong> Tap a word in a tagged
                translation to open its lexicon entry, and see how a Hebrew or Greek word is translated,
                where it’s used and what it’s found with. See{' '}
                <Link href="/docs/lexicons">Lexicons</Link>.
              </li>
              <li>
                <strong>Writing and presenting beside the reading.</strong> Notes and talks written
                next to the passage, and slides made from them, presented from the Mac with an iPhone or iPad as
                the remote. See <Link href="/docs/writing">Writing</Link> and{' '}
                <Link href="/docs/presenting">Presenting</Link>.
              </li>
              <li>
                <strong>AI that works with everything I have.</strong> My translations, lexicons, notes
                and writing, available to an assistant for research, writing and presentations, through
                the AI plan I already pay for. See <Link href="/docs/ai">AI</Link>.
              </li>
              <li>
                <strong>My library on my own terms.</strong> I can import the Bibles I own as USFM,
                OSIS, Zefania, XML or SWORD modules, and build anything else into the documented{' '}
                <code>.lamp</code> format, then read it all together. I don’t have to buy restrictively
                licensed content that only works in one provider’s app. See{' '}
                <Link href="/docs/modules">Modules</Link>.
              </li>
              <li>
                <strong>Notes and highlights that are mine to keep.</strong> I didn’t want years of
                study to depend on a company’s service carrying on, or on it not losing my data. Lamp
                Bible keeps your library on your device, with no account. Sync is optional, through
                your own iCloud Drive or WebDAV server, and notes and writing export to plain
                Markdown. See <Link href="/docs/sync">Sync &amp; backup</Link> and{' '}
                <Link href="/docs/import-export">Import &amp; export</Link>.
              </li>
            </ul>

            <h2 id="ai-as-a-tool">AI as a tool</h2>
            <p>
              I see AI as a tool: a powerful one, to be used with the care any tool needs. The worry it
              raises is an old one. In a talk I gave, “Has Mankind Evolved and Become Smarter?”, I
              quoted the story Plato told nearly two and a half thousand years ago, of an Egyptian king
              who was shown the newly invented art of writing. The king was not impressed:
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
              Plato’s king states what recent studies show, that our minds weaken when we stop using
              them. In a 2025 trial with nearly a thousand high-school students, those who practised
              maths with unrestricted access to ChatGPT scored 17% lower once it was taken away for the
              exam. Students whose version gave hints rather than answers did about as well as those
              who never had it. The harm came from letting the AI do the work.<sup>1</sup>
            </p>
            <p>C. S. Lewis made a deeper point in 1943:</p>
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
              So in Lamp Bible, AI is there to help you study, never to study for you, and you stay in
              charge of it.
            </p>
            <ul>
              <li>
                It’s off until you turn it on. Lamp Bible doesn’t sell AI or run an AI service. On the
                Mac you connect a plan you already have, and on iPhone and iPad, Apple Intelligence
                drafts reading plans on the device.
              </li>
              <li>
                Reader Chat can read your library but can’t edit anything in it. If you allow it, it can
                start a new writing from a conversation.
              </li>
              <li>
                When an assistant edits your writing, Lamp can mark every passage it changed until
                you’ve reviewed it. You can step through the changes, compare a passage with its
                original wording and restore it, or rewrite it yourself. The marks sync, so you can
                review on your iPhone or iPad too. See{' '}
                <Link href="/docs/ai#review">Reviewing the assistant’s changes</Link>.
              </li>
              <li>
                On doctrine, the assistant answers from scripture and from Bible Teaching’s articles,
                and shows you the passages, as described above.
              </li>
            </ul>
            <p>
              No machine will ever be wise, and no amount of knowledge will make us wise either.
              Scripture puts wisdom somewhere else:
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
              If you have a question about Lamp Bible or about anything on this page,{' '}
              <EmailLink subject="About" className={link}>
                email me
              </EmailLink>
              . For help with the app, see <Link href="/support">Support</Link>.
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
