import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { AppStoreBadge, MacDownloadButton } from '@/components/DownloadButtons'
import {
  AgentWorkspaceArt,
  AnalysisArt,
  HeroArt,
  HeroWindowArt,
  HighlightsArt,
  MacAnalysisArt,
  NotesArt,
  PhoneChatArt,
  PhoneWritingArt,
  PlansArt,
  ReaderArt,
  SearchArt,
  SlideArt,
  StudyArt,
  SyncArt,
} from '@/components/home/art'
import {
  AgentIcon,
  ChatIcon,
  CheckIcon,
  ExportIcon,
  FootnoteIcon,
  FormsIcon,
  HistoryIcon,
  type IconComponent,
  LaptopIcon,
  MicIcon,
  ModuleIcon,
  NoAccountIcon,
  OfflineIcon,
  PlanIcon,
  PlugIcon,
  RemoteIcon,
  RenderingIcon,
  SearchIcon,
  SeptuagintIcon,
  ShareIcon,
  SlidesIcon,
  SyncIcon,
  TableIcon,
  TagIcon,
} from '@/components/home/icons'
import { hasMacDownload, isMacBeta, macLabel, macRelease, site } from '@/lib/site'
import { EmailLink } from '@/components/EmailLink'
import { SnapRow } from '@/components/home/SnapRow'

/** The page's measure: one width for every section, so the chapters line up down the page. */
const wrap = 'mx-auto max-w-6xl px-5 sm:px-8'

/** A section's padding. */
const band = 'py-[4.5rem] sm:py-24 lg:py-28'

/** Running text, the same in every section. */
const body = 'text-[1.0625rem] leading-[1.6] text-muted'

/** A tile's title, the same in every grid. */
const tileTitle = 'text-[1rem] font-semibold leading-snug sm:text-[1.125rem]'

/** A tile's text: compact in a phone's two columns, running text from a tablet up. */
const tileBody = 'text-[0.95rem] leading-[1.5] text-muted sm:text-[1.0625rem] sm:leading-[1.6]'

/** A warm panel on paper: the drawings sit inside it and run off its bottom edge. */
const paperPanel = 'overflow-hidden rounded-[28px] border border-[rgb(28_22_18/0.07)] bg-[#efe7db]'

/** A raised panel on the dark ground. */
const darkPanel = 'overflow-hidden rounded-[28px] border border-line bg-raised'

const textLink = 'font-medium text-accent hover:underline hover:underline-offset-4'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="home overflow-x-clip">
        <Hero />
        <Facts />
        <Study />
        <Analysis />
        <Writing />
        <AI />
        <Library />
        <Download />
      </main>
      <SiteFooter />
    </>
  )
}

function Hero() {
  return (
    <section className="hero-glow relative overflow-hidden">
      <div className={`${wrap} pt-8 text-center sm:pt-7`}>
        <p className="hidden text-[0.8rem] font-semibold uppercase tracking-[0.2em] text-accent sm:block">
          Bible reading companion
        </p>
        <h1 className="mx-auto max-w-4xl text-balance font-serif text-[2.6rem] leading-[1.04] tracking-[-0.02em] sm:mt-3.5 sm:text-6xl lg:text-[4.25rem]">
          Read, study and write
          {/* Broken only where the line is long enough to hold each half whole. */}
          <br className="hidden sm:block" /> with Lamp Bible.
        </h1>
        <p className="mx-auto mt-4 max-w-[34rem] text-[1.05rem] leading-relaxed text-muted sm:text-[1.2rem]">
          Read the Bible alongside lexicons and commentaries. Follow a reading plan, take notes and
          draft a talk.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-6 sm:gap-4">
          <AppStoreBadge priority />
          {hasMacDownload ? (
            <MacDownloadButton />
          ) : (
            <Link
              href="#features"
              className="inline-flex h-[53px] w-[160px] items-center justify-center rounded-[11px] border border-line-strong text-[0.95rem] font-medium transition-colors hover:bg-raised"
            >
              See the features
            </Link>
          )}
        </div>

        <p className="mt-3 text-sm text-faint">
          {hasMacDownload ? (
            <>
              Free on iPhone and iPad.{' '}
              {isMacBeta ? 'The Mac app is in beta and requires' : 'Mac requires'} {macRelease.minimumOS}.
            </>
          ) : (
            'Free on iPhone and iPad. A Mac beta is on its way.'
          )}
        </p>
      </div>

      {/* On a phone, the iPhone, running off the bottom of the hero. */}
      <div className="relative mx-auto mt-8 max-w-[20.5rem] px-2 md:hidden">
        <div aria-hidden="true" className="lamplight pointer-events-none absolute -inset-x-16 -top-10 bottom-0" />
        <div className="relative">
          <HeroArt height="h-[440px]" />
        </div>
      </div>

      {/* From a tablet up: the Mac window, large enough to read, with the iPhone in front of its
          lower corner, since iPhone and iPad are what you can download today. */}
      <div className="relative mx-auto hidden w-fit pb-[10rem] pr-[3.5rem] pt-6 md:block lg:pb-[11rem] xl:pb-[12.5rem] lg:pr-[5rem]">
        <div aria-hidden="true" className="lamplight pointer-events-none absolute -inset-x-24 bottom-0 top-0" />
        <div className="relative w-[40rem] lg:w-[44rem] lg:[zoom:1.16] xl:[zoom:1.36]">
          <HeroWindowArt />
        </div>
        {/* Below the note in the study column: over the highlights and the bar at its foot. */}
        <div className="absolute right-0 top-[19rem] lg:top-[22.5rem] xl:top-[26.5rem]">
          <div className="w-[19.5rem] [zoom:0.78] lg:[zoom:0.86] xl:[zoom:0.94]">
            <HeroArt whole height="h-[19rem]" />
          </div>
        </div>
      </div>
    </section>
  )
}

/** What anyone deciding wants to know first, as plain facts. */
function Facts() {
  const facts: Array<{ label: string; icon: IconComponent }> = [
    { label: 'Free', icon: TagIcon },
    { label: 'Works offline', icon: OfflineIcon },
    { label: 'No account or tracking', icon: NoAccountIcon },
    { label: 'Exports to Markdown', icon: ExportIcon },
  ]
  return (
    <section aria-label="At a glance" className="border-y border-line bg-sunken">
      <ul className={`${wrap} grid grid-cols-2 gap-x-4 py-4 sm:py-5 lg:flex lg:justify-between lg:py-0`}>
        {facts.map(({ label, icon: Icon }) => (
          <li
            key={label}
            className="flex items-center gap-3 border-line py-2.5 text-[0.98rem] sm:justify-center lg:flex-1 lg:whitespace-nowrap lg:border-l lg:px-4 lg:py-6 lg:first:border-l-0"
          >
            <Icon className="h-5 w-5 shrink-0 text-accent" />
            {label}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="text-[0.8rem] font-semibold uppercase tracking-[0.18em] text-accent">{children}</p>
}

function SectionHeading({
  eyebrow,
  title,
  intro,
  centre = false,
}: {
  eyebrow: string
  title: string
  intro: ReactNode
  centre?: boolean
}) {
  return (
    <div className={centre ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-4 text-balance font-serif text-[2.2rem] leading-[1.06] tracking-[-0.02em] sm:text-[3rem] lg:text-[3.35rem]">
        {title}
      </h2>
      <p className={`mt-5 max-w-[38rem] ${body} ${centre ? 'mx-auto' : ''}`}>{intro}</p>
    </div>
  )
}

function Study() {
  return (
    <section id="features" className="surface-paper">
      <div className={`${wrap} ${band}`}>
        <SectionHeading
          eyebrow="Study"
          title="Tools for Bible study"
          intro="Look up words, compare commentary and take notes alongside the passage."
        />

        <div className="mt-12 space-y-6 lg:mt-14">
          <Chapter
            title="Read with lexicons and commentary"
            text="Tap a tagged word in the BSB, Hebrew, Greek or Septuagint to open its lexicon entry, or keep commentary and cross-references in a panel that scrolls with the verse you are reading."
            details={['Original headings, poetry, paragraphs and red letters', 'Five lexicons and five Bible dictionaries']}
            link={{ href: '/docs/reader', label: 'The reader' }}
            art={<PhonePair first={<StudyArt />} second={<ReaderArt />} />}
          />
          <Chapter
            flip
            title="Highlights and notes beside the passage"
            text="Highlight in four styles and any colour, and name colours by topic, such as “Promises” or “Calling”. Add formatted notes to a verse, a range or a whole chapter."
            details={['Organise highlights into sets', 'Notes export as plain Markdown']}
            link={{ href: '/docs/notes', label: 'Notes' }}
            art={<PhonePair first={<HighlightsArt />} second={<NotesArt />} />}
          />

          {/* The smaller tools, each in its own panel, the phones level and cut by the panel's
              edge. On a phone they scroll sideways. */}
          <SnapRow label="More study tools">
            {[
              {
                title: 'Reading plans',
                text: 'Follow one of three Companion plans or make your own, with reminders and a Home Screen widget.',
                href: '/docs/reading-plans',
                icon: PlanIcon,
                art: <PlansArt />,
              },
              {
                title: 'Search your library',
                text: 'Search by word, phrase or Strong’s number, and filter by book, module or tag.',
                href: '/docs/search',
                icon: SearchIcon,
                art: <SearchArt />,
              },
              {
                title: 'Optional sync',
                text: 'Keep your library on one device, or sync through iCloud Drive or your own WebDAV server.',
                href: '/docs/sync',
                icon: SyncIcon,
                art: <SyncArt />,
              },
            ].map((item) => (
              <li key={item.title} className={`${paperPanel} flex w-[82%] shrink-0 snap-start flex-col sm:w-[46%] lg:w-auto`}>
                <div className="px-6 pt-6 sm:px-7 sm:pt-7 lg:px-8 lg:pt-8">
                  <item.icon className="h-6 w-6 text-accent" />
                  <h3 className={`mt-4 ${tileTitle}`}>
                    <Link href={item.href} className="hover:underline hover:underline-offset-4">
                      {item.title}
                    </Link>
                  </h3>
                  <p className={`mt-1.5 ${body}`}>{item.text}</p>
                </div>
                <div className="mt-auto h-[17rem] overflow-hidden px-6 pt-7 lg:h-[18rem]">{item.art}</div>
              </li>
            ))}
          </SnapRow>
        </div>

        <Included />
      </div>
    </section>
  )
}

/** One of the features at full width, in its panel: its text on one side, its screens on the other. */
function Chapter({
  title,
  text,
  details,
  link,
  art,
  flip = false,
}: {
  title: string
  text: string
  details: string[]
  link: { href: string; label: string }
  art: ReactNode
  flip?: boolean
}) {
  return (
    <article className={`${paperPanel} grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]`}>
      <div className={`self-center px-6 pt-8 sm:px-10 sm:pt-11 lg:px-14 lg:py-14 ${flip ? 'lg:order-2' : ''}`}>
        <h3 className="max-w-md text-balance font-serif text-[1.85rem] leading-[1.1] tracking-[-0.015em] sm:text-[2rem]">
          {title}
        </h3>
        <p className={`mt-4 max-w-[32rem] ${body}`}>{text}</p>
        <ul className="mt-6 space-y-2.5">
          {details.map((detail) => (
            <li key={detail} className="flex items-start gap-3 text-[1rem]">
              <CheckIcon className="mt-[3px] h-[18px] w-[18px] shrink-0 text-accent" />
              {detail}
            </li>
          ))}
        </ul>
        <Link href={link.href} className={`mt-7 inline-block text-[1rem] ${textLink}`}>
          {link.label} →
        </Link>
      </div>
      <div className={`self-end px-6 pt-10 sm:px-10 lg:pt-12 ${flip ? 'lg:order-1' : ''}`}>{art}</div>
    </article>
  )
}

/**
 * Two iPhones side by side, level, running off the bottom of their panel. Where the column is
 * too narrow for two (a phone, and a small laptop beside the text), only the second shows, at a
 * size its text can be read at.
 */
function PhonePair({ first, second }: { first: ReactNode; second: ReactNode }) {
  return (
    <div className="relative mx-auto max-w-[38rem]">
      <div aria-hidden="true" className="lamplight pointer-events-none absolute -inset-10" />
      <div className="relative mx-auto grid h-[19rem] max-w-[18.5rem] grid-cols-1 gap-6 overflow-hidden sm:h-[20.5rem] sm:max-w-none sm:grid-cols-2 lg:max-w-[18.5rem] lg:grid-cols-1 xl:max-w-none xl:grid-cols-2">
        <div className="hidden sm:block lg:hidden xl:block">{first}</div>
        <div>{second}</div>
      </div>
    </div>
  )
}

/** What ships in the app, named as the bundled-content page names it. */
function Included() {
  const shelf: Array<{ group: string; items: string }> = [
    {
      group: 'Ten translations',
      items:
        'Berean Standard Bible, American Standard Version, World English Bible, Young’s Literal Translation, Reina-Valera 1909, Louis Segond 1910, the Hebrew Old Testament and Greek New Testament from STEPBible, and the Greek and English Septuagint',
    },
    {
      group: 'Five lexicons',
      items: 'Strong’s Hebrew and Greek, Brown-Driver-Briggs, TBESG and the UBS Dictionary of the Greek New Testament',
    },
    {
      group: 'Five Bible dictionaries',
      items: 'Open Bible Dictionary, Bible Teaching, and Animals, Plants and Trees, and Human-made Things in the Bible',
    },
    {
      group: 'Cross-references',
      items: 'The Treasury of Scripture Knowledge (Enhanced) and OpenBible.info',
    },
    {
      group: 'Reading plans',
      items: 'The Bible Companion and two Children’s Bible Companion plans, with their quizzes',
    },
  ]
  return (
    <div className="mt-16 border-t border-line pt-10 lg:mt-20">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h3 className={tileTitle}>Included in the app</h3>
        <Link href="/docs/included-content" className={`text-[1rem] ${textLink}`}>
          Bundled content →
        </Link>
      </div>
      <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[1.7fr_1fr_1fr_1fr_1fr]">
        {shelf.map(({ group, items }) => (
          <div key={group}>
            <dt className="text-[0.95rem] font-semibold">{group}</dt>
            <dd className="mt-1 text-[0.95rem] leading-[1.55] text-muted">{items}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-[0.95rem] text-muted">
        The King James Version is a free download where Lamp offers it.
      </p>
    </div>
  )
}

/** What the Strong's analysis shows, on iPhone, iPad and Mac. */
const analysisParts: Array<{ title: string; text: string; icon: IconComponent }> = [
  {
    title: 'Translated as',
    text: 'Compare English translations by frequency in a chart or list.',
    icon: RenderingIcon,
  },
  {
    title: 'Forms and grammar',
    text: 'See the Hebrew or Greek forms and their grammatical parsing.',
    icon: FormsIcon,
  },
  {
    title: 'By book',
    text: 'See where the word appears unusually often or rarely, and the words found with it.',
    icon: ShareIcon,
  },
  {
    title: 'In the Septuagint',
    text: 'Compare a Greek word’s use in the Old and New Testaments.',
    icon: SeptuagintIcon,
  },
]

/** The Strong's analysis as the page's centrepiece: the Mac's charts, the iPhone's sheet in front. */
function Analysis() {
  return (
    <section id="analysis">
      <div className={`${wrap} ${band}`}>
        <SectionHeading
          centre
          eyebrow="Word analysis"
          title="See how a word is used"
          intro="Open word analysis from a lexicon entry or Strong’s search to see how often a word occurs, how it is translated and which words occur alongside it."
        />

        <figure className="mt-12 lg:mt-14">
          <div className={`${darkPanel} relative px-5 pt-8 sm:px-10 sm:pt-10 lg:px-12 lg:pt-12`}>
            <div aria-hidden="true" className="lamplight pointer-events-none absolute inset-x-0 -bottom-20 top-10" />
            <div className="relative mx-auto h-[25rem] w-fit md:h-auto">
              <div className="relative hidden w-[44rem] md:block md:[zoom:0.86] lg:mr-[6.5rem] lg:w-[46rem] lg:[zoom:1.06] xl:[zoom:1.2]">
                <MacAnalysisArt />
              </div>
              {/* In front of the Mac's verses, running off the panel's foot. */}
              <div className="relative mx-auto max-w-[18.5rem] md:absolute md:bottom-0 md:right-0 md:w-[18.5rem] md:[zoom:0.8] lg:[zoom:0.9] xl:[zoom:0.96]">
                <div className="h-[25rem] overflow-hidden md:h-[27rem]">
                  <AnalysisArt />
                </div>
              </div>
            </div>
          </div>
          <figcaption className="mx-auto mt-7 max-w-[40rem] text-balance text-center font-serif text-[1.2rem] leading-[1.5] sm:text-[1.3rem]">
            The Berean Standard Bible translates ἀγάπη as “love”{' '}
            <span className="font-semibold">112 of its 116 times</span>, and as “beloved” and “love
            feasts” once each.
          </figcaption>
        </figure>

        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-x-10">
          {analysisParts.map((part) => (
            <li key={part.title}>
              <part.icon className="h-6 w-6 text-accent" />
              <p className={`mt-3.5 ${tileTitle}`}>{part.title}</p>
              <p className={`mt-1.5 ${tileBody}`}>{part.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Link href="/docs/search#analysis" className={`text-[1rem] ${textLink}`}>
            Word analysis →
          </Link>
        </div>
      </div>
    </section>
  )
}

function Writing() {
  const items: Array<{ title: string; text: string; icon: IconComponent; mac?: boolean; href?: string }> = [
    {
      title: 'Automatic footnote numbering',
      text: 'Footnotes number in order of first mention using any label you like.',
      icon: FootnoteIcon,
    },
    {
      title: 'Tables and scripture',
      text: 'Quote passages, link scripture references and organise comparisons in tables.',
      icon: TableIcon,
    },
    {
      title: 'Pictures and recordings',
      text: 'Insert photos or record audio directly into a document.',
      icon: MicIcon,
    },
    {
      title: 'Present and control',
      text: 'Present full screen at a lectern, or control a Mac presentation with speaker notes and a timer.',
      icon: RemoteIcon,
    },
    {
      title: 'The Mac editor',
      text: 'Visual and Markdown editing, drafts by series, tags and key scriptures, and Revision History.',
      icon: HistoryIcon,
      mac: true,
      href: '/docs/writing#on-the-mac',
    },
    {
      title: 'Slide Studio',
      text: 'Slides with scripture, word-analysis charts, timelines and maps, with your manuscript as speaker notes.',
      icon: SlidesIcon,
      mac: true,
      href: '/docs/presenting',
    },
  ]

  return (
    <section id="writing" className="surface-paper">
      <div className={`${wrap} ${band}`}>
        <SectionHeading
          eyebrow="Writing"
          title="Write, then present"
          intro="Write sermons, studies and devotionals, then create slides in the Mac app."
        />

        {/* Both halves: the iPhone editor in front of the Mac's Slide Studio. */}
        <div className={`${paperPanel} relative mt-12 px-5 pt-8 sm:px-10 sm:pt-10 lg:mt-14 lg:px-12 lg:pt-12`}>
          <div aria-hidden="true" className="lamplight pointer-events-none absolute inset-x-0 -bottom-20 top-10" />
          <div className="relative mx-auto flex flex-col md:block lg:w-fit">
            <div className="relative lg:ml-[11rem] lg:w-[42rem] lg:[zoom:1.06] xl:[zoom:1.18]">
              <SlideArt />
              <p className="mt-4 hidden items-center justify-end gap-2.5 pb-10 text-sm text-faint lg:flex">
                Slide Studio <Badge>{macLabel}</Badge>
              </p>
            </div>
            <div className="relative mx-auto mt-8 h-[24rem] w-full max-w-[18.5rem] overflow-hidden md:mt-10 md:h-[26rem] lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:h-[30rem] lg:[zoom:0.9] xl:[zoom:0.96]">
              <PhoneWritingArt />
            </div>
          </div>
        </div>

        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-3 lg:gap-x-10">
          {items.map((item) => (
            <li key={item.title}>
              <item.icon className="h-6 w-6 text-accent" />
              <p className={`mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 ${tileTitle}`}>
                {item.href ? (
                  <Link href={item.href} className="hover:underline hover:underline-offset-4">
                    {item.title}
                  </Link>
                ) : (
                  item.title
                )}
                {item.mac && <Badge>{macLabel}</Badge>}
              </p>
              <p className={`mt-1.5 ${tileBody}`}>{item.text}</p>
            </li>
          ))}
        </ul>
        <Link href="/docs/writing" className={`mt-12 inline-block text-[1rem] ${textLink}`}>
          Writing →
        </Link>
      </div>
    </section>
  )
}

function AI() {
  const providers = ['Apple Intelligence', 'OpenAI Codex', 'Claude Code', 'OpenCode', 'Google Antigravity']
  const tiles: Array<{ title: string; text: string; icon: IconComponent; mac?: boolean }> = [
    {
      title: 'Reader Chat',
      text: 'Discuss a chapter or selected text with your installed modules as reference, on the Mac or from a paired iPhone or iPad.',
      icon: ChatIcon,
    },
    {
      title: 'Write with an agent',
      text: 'Open a workspace beside a draft. The agent edits the draft you see, and every edit is saved in Revisions.',
      icon: AgentIcon,
      mac: true,
    },
    {
      title: 'Your library in other apps',
      text: 'Once you allow it, Claude Desktop, Codex, Cursor or OpenCode can search your library and read passages.',
      icon: PlugIcon,
      mac: true,
    },
  ]
  return (
    <section id="ai">
      <div className={`${wrap} ${band}`}>
        <SectionHeading
          eyebrow="AI"
          title="Bring your own AI"
          intro="Lamp Bible doesn’t sell AI, and it is off until you turn it on. Apple Intelligence drafts reading plans on-device; on the Mac, connect the plan you already pay for."
        />
        <p className="mt-6 flex flex-wrap gap-x-2 gap-y-1 text-[0.98rem] text-muted">
          {providers.map((name, i) => (
            <span key={name}>
              <span className="text-ink">{name}</span>
              {i < providers.length - 1 && <span className="ml-2 text-faint">·</span>}
            </span>
          ))}
        </p>

        {/* On a phone, Reader Chat from the Mac, continued in the iPhone's reader. */}
        <div className={`${darkPanel} relative mt-10 px-6 pt-8 md:hidden`}>
          <div aria-hidden="true" className="lamplight pointer-events-none absolute inset-x-0 -bottom-20 top-10" />
          <div className="relative mx-auto h-[25rem] max-w-[18.5rem] overflow-hidden">
            <PhoneChatArt />
          </div>
        </div>
        <div className={`${darkPanel} relative mt-10 hidden px-10 pt-10 md:block lg:px-12 lg:pt-12`}>
          <div aria-hidden="true" className="lamplight pointer-events-none absolute inset-x-0 -bottom-20 top-10" />
          <div className="relative mx-auto h-[30rem] max-w-3xl overflow-hidden lg:h-[34rem] lg:[zoom:1.12] xl:h-[33rem] xl:[zoom:1.24]">
            <AgentWorkspaceArt />
          </div>
        </div>

        <ul className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-3">
          {tiles.map((tile) => (
            <li key={tile.title}>
              <tile.icon className="h-6 w-6 text-accent" />
              <p className={`mt-3.5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 ${tileTitle}`}>
                {tile.title}
                {tile.mac && <Badge>{macLabel}</Badge>}
              </p>
              <p className={`mt-1.5 ${body}`}>{tile.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/docs/ai" className={`text-[1rem] ${textLink}`}>
            How AI works →
          </Link>
          <p className="text-[0.95rem] text-muted">
            Uses your own plan. Your credentials stay with the provider’s tool.
          </p>
        </div>
      </div>
    </section>
  )
}

function Library() {
  const cards: Array<{ title: string; text: ReactNode; icon: IconComponent; link: { href: string; label: string } }> = [
    {
      title: 'Offline and private',
      text: 'Reading works offline with no account, analytics or tracking. Keep your library on one device, or sync it through iCloud Drive or your own WebDAV server.',
      icon: OfflineIcon,
      link: { href: '/privacy/apps', label: 'App privacy' },
    },
    {
      title: 'Open format, plain exports',
      text: (
        <>
          Notes and writing export to plain Markdown. Install or build{' '}
          <code className="rounded border border-line bg-raised px-1.5 py-0.5 text-[0.85em]">.lamp</code>{' '}
          modules from the published schemas, or import a Bible from USFM, OSIS, Zefania or SWORD files.
        </>
      ),
      icon: ModuleIcon,
      link: { href: '/docs/modules', label: 'How modules work' },
    },
    {
      title: `The ${macLabel}`,
      text: 'Tabs and separate windows, up to four translations side by side, Go to Anything with ⌘K, and the writing and slide tools, synced with your iPhone and iPad.',
      icon: LaptopIcon,
      link: { href: '/docs/mac', label: 'The Mac app' },
    },
  ]
  return (
    <section id="modules" className="surface-paper">
      <div className={`${wrap} ${band}`}>
        <SectionHeading
          eyebrow="Your library"
          title="Offline, open and yours"
          intro="Translations, commentaries, notes and writing all use the same documented .lamp module format, and nothing you read needs a connection."
        />
        <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:gap-6">
          {cards.map((card) => (
            <li key={card.title} className={`${paperPanel} flex flex-col p-7 lg:p-9`}>
              <card.icon className="h-6 w-6 text-accent" />
              <h3 className={`mt-4 ${tileTitle}`}>{card.title}</h3>
              <p className={`mt-2 ${body}`}>{card.text}</p>
              <Link href={card.link.href} className={`mt-auto pt-6 text-[1rem] ${textLink}`}>
                {card.link.label} →
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block whitespace-nowrap rounded-full border border-line-strong px-2.5 py-0.5 text-[0.8rem] font-medium text-muted">
      {children}
    </span>
  )
}

function Download() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="lamplight pointer-events-none absolute inset-x-0 -bottom-40 top-0" />
      <div className="relative mx-auto max-w-3xl px-5 py-[4.5rem] text-center sm:px-8 sm:py-[5.5rem]">
        <Image
          src="/lampicon.png"
          alt=""
          width={192}
          height={192}
          loading="eager"
          className="mx-auto h-16 w-16 rounded-[22%] shadow-[0_24px_40px_-18px_rgb(0_0_0/0.7)] ring-1 ring-black/10 sm:h-20 sm:w-20"
        />
        <h2 className="mt-7 font-serif text-[2.4rem] leading-[1.05] tracking-[-0.02em] sm:text-[3.35rem]">
          Start reading
        </h2>
        <p className={`mx-auto mt-4 max-w-[32rem] ${body}`}>
          Free on iPhone and iPad, with translations, lexicons, commentaries and plans inside the app.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <AppStoreBadge size="lg" />
          {hasMacDownload && <MacDownloadButton size="lg" />}
        </div>
        <p className="mt-3.5 text-sm text-faint">
          {hasMacDownload
            ? isMacBeta
              ? `The Mac app is in beta and requires ${macRelease.minimumOS}.`
              : `Mac requires ${macRelease.minimumOS}.`
            : 'A Mac beta is on its way.'}
        </p>

        <p className="mt-10 text-[0.95rem] text-muted">
          Questions or a feature request?{' '}
          <a
            href={site.issuesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            Open an issue
          </a>{' '}
          or email <EmailLink className="text-accent hover:underline" />.
        </p>
      </div>
    </section>
  )
}
