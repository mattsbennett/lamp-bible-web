import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { EmailLink } from '@/components/EmailLink'
import { OnThisPage, OnThisPageFolded } from '@/components/docs/OnThisPage'

export const metadata: Metadata = {
  title: 'About the author',
  description:
    'Matthew Bennett on what he believes, why he made Lamp Bible, and how he thinks about AI in Bible study.',
}

const sections = [
  { id: 'who-i-am', title: 'Who I am' },
  { id: 'what-i-believe', title: 'What I believe' },
  { id: 'bible-teaching', title: 'Bible Teaching' },
  { id: 'why-i-made-lamp-bible', title: 'Why I made Lamp Bible' },
  { id: 'ai-as-a-tool', title: 'AI as a tool for Bible study' },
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
            <h1 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">About the author</h1>
            <p className="mt-3 text-muted">Matthew Bennett</p>
          </header>

          <div className="mt-8 xl:hidden">
            <OnThisPageFolded items={sections} />
          </div>

          <div className="doc mt-12">
            <h2 id="who-i-am">Who I am</h2>
            <p>
              I’m Matthew Bennett. I’m a software developer and a Bible student, and I created
              Lamp Bible for my own reading and study.
            </p>

            <h2 id="what-i-believe">What I believe</h2>
            <p>
              I’m a Christadelphian, and my beliefs are summed up in the Birmingham Amended Statement
              of Faith, which is the basis of fellowship of most Christadelphian ecclesias. I’ve{' '}
              <Link href="/about/statement-of-faith">reproduced it in full on this site</Link>, along
              with the proof passages for each clause.
            </p>
            <p>
              Often a statement of faith is a set of doctrinal positions an organisation has adopted,
              and it goes through revision after revision as societal norms change. The Birmingham
              Amended Statement of Faith isn’t that kind of document, nor is it a record of what
              Christadelphians have decided: its purpose is to summarise what the Bible itself
              teaches (and does not teach), each clause with its own supporting passages. It
              isn’t meant to be taken as an authority in its own right. Rather, amongst all the doctrinal
              variation, confusion and apostasy within Christianity, which the prophets, the apostles
              and Jesus Christ foretold (Daniel 7:25; Acts 20:29–30; 1 Timothy 4:1; 2 Timothy 4:3–4;
              2 Peter 2:1; Matthew 24:10–11), it’s there to briefly reiterate the core truths of God’s inspired word,
              and to form the basis of our community’s common scriptural understanding and of our
              fellowship: sharing together in the knowledge (and its outworking) and blessings of God’s promises to the
              faithful (Colossians 1:9–12; Ephesians 3:6). So if a clause is incorrect, the way to show it is from scripture alone, and
              I’m always glad to discuss it.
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
              articles, with a summary of them all at the start. Each one shows what the whole Bible
              teaches on a single subject, with every point backed by passages. It’s
              licensed under CC BY-SA, so you’re free to share it.
            </p>
            <p>
              Its summary follows the{' '}
              <Link href="/about/statement-of-faith">Birmingham Amended Statement of Faith</Link> in
              order, from the inspiration of scripture to the kingdom delivered to the Father, and
              closes with the Commandments of Christ. The statement lists the doctrines to be rejected
              separately, but the summary deals with them alongside the teachings they contradict. The
              articles then take each teaching further, with the passages for every point, and answer
              the common misunderstandings of it.
            </p>
            <p>
              Scripture doesn’t give its teaching as a list of points, but across sixty-six books of
              history, law, poetry, prophecy and letters, completed in Jesus. When the tempter urged
              Jesus to throw himself down from the temple, he quoted Psalm 91: “He will command His
              angels concerning You” (Matthew 4:6). Taken on its own, that verse could seem to promise
              him protection whatever he did. But Jesus replied, “It is also written: ‘Do not put the
              Lord your God to the test’” (Matthew 4:7, quoting Deuteronomy 6:16). A right
              understanding of scripture requires synthesis: bringing together all that it says on a
              subject, and reading each passage in the light of the others.
            </p>
            <p>
              But synthesis isn’t enough on its own. It must be accompanied by faith: “without faith it
              is impossible to please God” (Hebrews 11:6), and the scriptures can make us “wise for
              salvation through faith in Christ Jesus” (2 Timothy 3:15). It must be accompanied by
              prayer too. The psalmist asked God, “Open my eyes that I may see wondrous things from Your
              law” (Psalm 119:18), and James tells anyone who lacks wisdom to “ask God, who gives
              generously to all without finding fault”, and to “ask in faith, without doubting” (James
              1:5–6). Daniel’s example shows study and prayer together. He understood from Jeremiah’s
              writings that the desolation of Jerusalem would last seventy years, so he turned to God in
              prayer (Daniel 9:2–3), and while he was still praying, Gabriel came to give him “insight
              and understanding” (Daniel 9:21–22). No app can supply faith or prayer. It’s the
              synthesis that the Bible Teaching articles are there to help with.
            </p>
            <p>
              On the Mac, when you ask Reader Chat or a writing agent about a doctrine, or when a
              writing makes a doctrinal claim, the assistant is told to start from the matching
              article’s conclusion. To call a conclusion wrong or weak, it has to offer a reading that accounts for every passage the article rests on, stays consistent with
              the other articles, contradicts no scripture and answers the article’s own reasons;
              otherwise the conclusion stands. Scripture still decides, though: an article
              only carries weight because of the passages behind it, and any alternative is judged by
              those same passages. Other AI apps you connect to your library are given the same rule.
            </p>

            <h2 id="why-i-made-lamp-bible">Why I made Lamp Bible</h2>
            <p>
              Lamp Bible started in 2023 as a simple companion to my Bible reading. It listed each
              day’s readings from The Bible Companion, the reading plan Robert Roberts (a
              Christadelphian) created in the early 1850s, and opened them in another Bible app. It’s
              now grown into a hub for all my own reading and study.
            </p>
            <p>There were six things I wanted that no app I could find gave me together:</p>
            <ul>
              <li>
                Daily reading from The Bible Companion, which was my first goal: the day’s{' '}
                <Link href="/docs/reading-plans">readings</Link> listed in one place, ready to open.
              </li>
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
              <li>
                <Link href="/docs/ai">AI</Link> that can work with everything in my library — my
                translations, lexicons, notes and writing — for research, writing and presentations,
                through the AI plan I already pay for.
              </li>
            </ul>
            <p>
              And Lamp Bible is free. It always will be, and it will never have paid content or paid
              features. Paul explained to the Corinthians why he took nothing from them for his
              preaching, though he had every right to:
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
            <p>
              Releasing an app isn’t preaching in the way Paul’s was, so the comparison is a loose one,
              though with Bible Teaching and The Bible Companion Quizzes bundled, Lamp Bible does carry
              the gospel as I understand it.
              But his reason is mine: he would “put up with anything rather than hinder the gospel of
              Christ” (1 Corinthians 9:12), and I don’t want a price to stand between anyone and the
              Bible. Paul also writes that “those who preach the gospel should receive their living from
              the gospel” (1 Corinthians 9:14), so I’m not saying all Bible study software or resources
              should be free. It’s a decision I’ve made for mine.
            </p>
            <p>
              That decision does come with a limitation. Most modern translations, and many of the best
              known commentaries and dictionaries, are under copyright, and because Lamp Bible has
              nothing for sale, you won’t find them in the app. You can still add content that you own
              and are licensed to use this way. A Bible in one of the common formats can be{' '}
              <Link href="/docs/modules/import-bible">imported directly</Link>, and other works can be{' '}
              <Link href="/docs/modules/authoring">built into modules</Link> in the{' '}
              <code>.lamp</code> format. That takes some technical know-how, but an AI agent can help
              you with it, or do most of the work for you.
            </p>

            <h2 id="ai-as-a-tool">AI as a tool for Bible study</h2>
            <p>
              In May 2026 an unreleased model from OpenAI, working on its own, disproved a conjecture Paul Erdős made
              in 1946 that mathematicians had broadly believed for eighty years.<sup>1</sup> In
              November 2026, Levent Alpöge, a mathematician at Anthropic, released a proof of the Riemann
              hypothesis, which Bernhard Riemann posed in 1859 and which is one of the most famous
              problems in mathematics. He worked it out with Anthropic’s AI, Claude, and it runs to 17
              million lines of Lean, a language in which a computer checks every step. The next day the
              Lean FRO, which develops Lean, and the Mathlib Initiative, which supports its library of
              mathematics, wrote, “We have full confidence that Alpöge’s proof of the Riemann Hypothesis is
              correct.”<sup>2</sup> Building
              tools like this is part of what God made us for. He told the first humans to “fill the
              earth and subdue it” (Genesis 1:28). When the tabernacle was built, God filled Bezalel
              “with the Spirit of God, with skill, ability, and knowledge in all kinds of
              craftsmanship” (Exodus 31:3), so Bezalel’s skill came from God. And “it is the glory of
              God to conceal a matter and the glory of kings to search it out” (Proverbs 25:2).
            </p>
            <p>
              At Babel, though, a united people set out to “make a name for [themselves]”, and God says,
              “nothing they devise will be beyond them” (Genesis 11:4, 6). It could almost be a
              sentence from a forecast about AI, and God responded by limiting it. C. S. Lewis made a
              related point in 1943:
            </p>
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
              We can already see that happening with AI. Its power is beyond question, as those two
              proofs (and a rapidly growing body of others) show, and mathematics is just one small
              field. A 2025 study, mostly of software tasks, found that the length of task AI could
              complete had been growing exponentially for six years, doubling about every seven
              months.<sup>3</sup> But AI can also leave our own minds weaker. In a trial published in
              2025, nearly a thousand high-school students practised maths, some of them with an AI tutor built on
              GPT-4. Those who had unrestricted access to it scored 17% lower on the exam, taken
              without it, than students who had practised without AI. Students whose version gave
              hints rather than answers did about as well as those who never had it, which suggests
              the harm came from letting the AI do the work. The researchers’ word for it was a
              “crutch”.<sup>4</sup>
            </p>
            <p>
              The worry is an old one. Nearly two and a half thousand years ago, Plato told the story
              of an Egyptian king who was shown the newly invented art of writing. The king was not
              impressed:
            </p>
            <figure className="quote">
              <blockquote>
                <p>
                  “this discovery of yours will create forgetfulness in the learners’ souls, because they
                  will not use their memories… they will appear to be omniscient and will generally know
                  nothing; they will be tiresome company, having the show of wisdom without the reality.”
                </p>
              </blockquote>
              <figcaption>Plato, <em>Phaedrus</em> 275a–b, translated by Benjamin Jowett</figcaption>
            </figure>
            <p>
              Plato’s king states what that trial suggests, that our minds weaken when we stop using
              them.
              On writing and words in particular, though, scripture draws a line between the words of men and the
              word of God. Ecclesiastes ends by speaking of the words of the wise as “given by one
              Shepherd” (Ecclesiastes 12:11, ESV), and that Shepherd is God, the “Shepherd of Israel”
              (Psalm 80:1). Then the Preacher warns, “My son, beware of anything beyond these. Of making
              many books there is no end, and much study is a weariness of the flesh” (Ecclesiastes
              12:12, ESV). Paul
              tells Timothy that “all Scripture is God-breathed”, and that the Holy Scriptures “are able
              to make you wise for salvation through faith in Christ Jesus” (2 Timothy 3:15–16).
            </p>
            <p>
              Further on the topic of true wisdom, Job opens chapter 28 with the example of mining technology: “The
              miner strikes the flint; he overturns mountains at their base” (Job 28:9). Then he asks,
              “But where can wisdom be found, and where does understanding dwell?” (Job 28:12), and he
              continues his search until he reaches the answer, in verse 28:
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
            <p>
              By that definition, no machine will ever be wise, and no amount of knowledge will make us
              wise either. Wisdom is from God alone (Job 28:21–28), and we only have experience
              of it insomuch as we learn and keep his commandments (Deuteronomy 4:6; Psalm 111:10) —
              something we cannot achieve fully by our own effort — only by grace and through faith in
              Jesus Christ (Ephesians 2:8–10), and ultimately when we are made perfect at his return to
              this earth (Acts 1:11; 1 John 3:2) to set up his Father’s kingdom on it
              (Daniel 2:44; Matthew 26:29). That hope is the gospel the apostles preached, and those
              who believed it were baptised: “when they believed Philip as he preached the gospel of the
              kingdom of God and the name of Jesus Christ, they were baptized, both men and women” (Acts
              8:12; see also Acts 2:38).
            </p>
            <p>
              Coming back to AI, then, I think we can use it gratefully, and better still use it in
              God’s service, as Bezalel used his skill, knowing that it’s a gift from God. But it would be a mistake to
              confuse this tool’s newfound capabilities with wisdom, or to outsource our thinking to it. What we do with our minds
              shapes them. Paul writes, “be transformed by the renewing of your mind” (Romans 12:2).
              That renewal comes from God, through his word. The new self “is being renewed in
              knowledge in the image of its Creator” (Colossians 3:10), and a few verses later Paul
              adds, “Let the word of Christ richly dwell within you” (Colossians 3:16).
              That’s why I’ve tried to build AI into Lamp Bible so that it helps with study
              without doing our reading and thinking for us:
            </p>
            <ul>
              <li>
                AI is off until you turn it on, and Lamp Bible doesn’t sell AI or run an AI service.
                Apple Intelligence can draft reading plans on the device, on iPhone, iPad and Mac. For
                everything else, you connect an AI plan or account you already have on the Mac.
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
                articles, and to show you the passages. But an AI isn’t guaranteed to follow its
                instructions, and what it says isn’t predictable: ask the same question twice and you
                may get two different answers.
              </li>
            </ul>
            <p>
              In the end, each of us will always be personally responsible for what we believe, teach
              and do, whatever help we’ve used. Paul writes that “each of us will give an account of
              himself to God” (Romans 14:12), and we can’t hand that responsibility
              over to an AI, or to anyone else.
              He also urges Timothy, “Make every effort to present yourself approved to God, an
              unashamed workman who accurately handles the word of truth” (2 Timothy 2:15).
            </p>
            <p>
              God’s word is meant to be discussed and shared with other people who are searching to
              understand it and follow its teaching. In Malachi’s day, “they that feared the LORD spake
              often one to another: and the LORD hearkened, and heard it” (Malachi 3:16, KJV), and the
              Bereans “examined the Scriptures every day to see if these teachings were true” (Acts
              17:11). Hebrews urges us “[not to forsake] the assembling of ourselves together… but
              [to exhort] one another” (Hebrews 10:25, KJV). And the first believers, once they were baptised,
              “devoted themselves to the apostles’ teaching and to the fellowship, to the breaking of
              bread and to prayer” (Acts 2:41–42). AI is no replacement for any of that. If you’d like to
              study the Bible with others, you can find a Christadelphian ecclesia in this{' '}
              <a href="https://christadelphianchurches.com/church-directory/">directory of ecclesias</a>
              {' '}or, if there isn’t one near you, study online with a personal tutor, free of charge, at{' '}
              <a href="https://thisisyourbible.com/">thisisyourbible.com</a>.
            </p>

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
              Unless otherwise indicated, scripture quotations are from the Berean Standard Bible.
            </p>
            <p className="text-sm text-muted">
              Scripture quotations marked (ESV) are from the ESV® Bible (The Holy Bible, English
              Standard Version®), © 2001 by Crossway, a publishing ministry of Good News Publishers.
              ESV Text Edition: 2025. The ESV text may not be quoted in any publication made available
              to the public by a Creative Commons license. The ESV may not be translated in whole or in
              part into any other language. Used by permission. All rights reserved.
            </p>
            <p className="text-sm text-muted">
              Scripture quotations marked (KJV) are from the Authorized (King James) Version. Rights in
              the Authorized Version in the United Kingdom are vested in the Crown. Reproduced by
              permission of the Crown’s patentee, Cambridge University Press.
            </p>
            <p className="text-sm text-muted">
              1. Kai Williams, “OpenAI’s math breakthrough played to AI’s strengths,”{' '}
              <em>Understanding AI</em>, 28 May 2026; Noga Alon et al., “Remarks on the disproof of the
              unit distance conjecture,” arXiv:2605.20695 (20 May 2026).
            </p>
            <p className="text-sm text-muted">
              2. Lean FRO and Mathlib Initiative, “Lean verification of the Riemann Hypothesis,”{' '}
              <em>Lean community blog</em>, 21 November 2026.
            </p>
            <p className="text-sm text-muted">
              3. METR, “Measuring AI Ability to Complete Long Software Tasks,” 19 March 2025.
            </p>
            <p className="text-sm text-muted">
              4. Hamsa Bastani et al., “Generative AI without guardrails can harm learning: Evidence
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
