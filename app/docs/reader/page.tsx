import type { Metadata } from 'next'
import Link from 'next/link'
import { DocPage, Callout, Figure, Table } from '@/components/docs/DocPage'
import { Platform } from '@/components/docs/Platform'
import { ReaderArt, ReaderNotesArt } from '@/components/home/art'

export const metadata: Metadata = {
  title: 'The reader',
  description:
    'Read and compare translations, look up words, use study tools and listen to passages on iPhone, iPad and Mac.',
}

export default function Page() {
  return (
    <DocPage
      href="/docs/reader"
      title="The reader"
      intro="Read passages, look up words, view commentary and notes, and listen to readings."
    >
      <h2>The text</h2>
      <p>
        The reader preserves the formatting supplied by each translation module: section headings,
        paragraph breaks, poetry stanzas with hanging indents, superscriptions, italicised supplied
        words, small-caps divine names, red-letter words of Christ, and word-level Strong’s numbers
        with morphology codes. Tap or click any tagged word to open its lexicon entry (see{' '}
        <Link href="/docs/lexicons">Lexicons</Link> to set your preferred order).
      </p>
      <p>
        When a translation specifies heading types, each is styled distinctly: major divisions in
        larger centred small capitals, psalm titles in italic, acrostic letters and speakers in
        small capitals, and editorial notes in small type. Unclassified headings render as standard
        section headings.
      </p>
      <p>
        Translator footnotes appear as small linked numbers in the text, and cross-references appear
        as italic labels or a dagger (†). Tap or click any marker to open its note.
      </p>
      <Figure whole caption="Psalm 23 in the BSB, with its italic title and poetic line breaks. Tapping the footnote after “shepherd” opens the note and previews its linked passage.">
        <ReaderNotesArt />
      </Figure>

      <h2>Translations</h2>
      <p>
        Translations are grouped by language, with Hebrew and Greek under{' '}
        <strong>Biblical Languages</strong> at the bottom. Complete Bibles appear before partial
        texts such as Brenton’s Septuagint, and Strong’s-tagged translations are marked.
      </p>
      <p>
        The King James Version is a free download: find it under{' '}
        <strong>Available to Download</strong> in the Library’s Bibles. Lamp doesn’t offer it in
        the United Kingdom, the Isle of Man, Jersey or Guernsey.
      </p>
      <p>
        The book picker lists only books included in the active translation. Switching translations
        keeps your current passage where possible, or falls back to the first book in the same
        testament. If a link, search result or plan reading points to a book missing from your
        active translation, Lamp offers another installed translation (preferring one in the same
        language).
      </p>
      <p>
        Book names match the translation’s language (such as <em>Génesis</em> in Reina-Valera and{' '}
        <em>Genèse</em> in Segond). You can type references using either those names or English
        names, with or without accents. Notes, cross-references, commentary and word analysis use
        English book names.
      </p>
      <p>
        When reading a translation with different verse numbering, commentary automatically maps to
        the matching English chapters—for example, showing Psalm 51 commentary alongside the
        Septuagint’s Psalm 50.
      </p>

      <h2>Cross-references</h2>
      <p>
        Two cross-reference sets ship as commentary series: the Treasury of Scripture Knowledge,
        Enhanced and the OpenBible.info cross-reference set. Select either in the commentary panel
        to browse clickable references for every verse in the chapter. References inside lexicon
        entries and your own notes are also clickable, and translations with inline cross-references
        mark them directly in the text.
      </p>

      <Platform only="ios">
        <h2>On iPhone and iPad</h2>

        <h3>Word lookups</h3>
        <p>
          Tap a tagged word to open its lexicon entry. If the word is highlighted, tapping opens its
          highlight panel instead; choose <strong>More</strong> → <strong>Look Up</strong> to reach
          the lexicon. Enable <strong>Show Word Hints</strong>{' '}in Settings → Translations &amp;
          Lexicons to underline every tagged word in the chapter.
        </p>

        <Figure caption="Tapping “Word” in John 1:1 opens its Strong’s entry, with buttons to search its verses and analyse it.">
          <ReaderArt />
        </Figure>

        <h3>Verse actions</h3>
        <p>
          Tap a verse number to <strong>Highlight</strong> the whole verse or{' '}
          <strong>Add Note</strong> in the <Link href="/docs/notes">Notes panel</Link>. Select any
          text span for <strong>Highlight</strong> and <strong>Search</strong> alongside standard
          Copy, Look Up and Share actions. Tap an existing highlight to edit or remove it.
          Highlights are character-precise and stored per translation (see{' '}
          <Link href="/docs/highlights">Highlights</Link>).
        </p>
        <p>
          Tap a footnote or cross-reference marker to open a sheet for that verse. Footnotes keep
          their formatting, preview cited passages in the same translation, and link to installed
          commentaries or books (links to uninstalled modules stay plain text). Cross-reference
          sheets list each linked passage for quick preview. Markers are automatically excluded from
          highlights, text selections, Copy and Search.
        </p>

        <h3>The tool panel</h3>
        <p>
          Choose <strong>Show Tools</strong> to open a study panel below the passage. On iPad,
          choose <strong>Split Right</strong> from the panel menu (or change the layout in Settings)
          to place it beside the passage under a shared header. Drag the divider to resize, or drag
          past its minimum size to close it. Choose a tool from <strong>Reader Tools</strong> at
          the left of the panel’s header; the pin beside it keeps a writing or a dictionary entry
          in the panel:
        </p>

        <Table>
          <thead>
            <tr>
              <th>In the panel</th>
              <th>Shows</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Verse</td>
              <td>
                The verse you are reading: its translation notes, original-language words and
                cross-references.
              </td>
            </tr>
            <tr>
              <td>Lexicon</td>
              <td>
                The lexicon entry for a word you tap in the reader, kept in the panel rather than a
                sheet.
              </td>
            </tr>
            <tr>
              <td>Notes</td>
              <td>
                Your chapter highlights, chapter note and verse notes for the current chapter,
                editable in place. See <Link href="/docs/notes">Notes</Link>.
              </td>
            </tr>
            <tr>
              <td>Commentary</td>
              <td>
                Exposition for the current chapter from your chosen commentary series (including the
                bundled cross-reference sets). Untitled notes are labelled by verse (e.g. v. 3 or
                vv. 3–5). If a volume includes front matter, a link above the first note opens it
                section by section with <strong>Previous</strong> and <strong>Next</strong>. Set
                your <strong>Default Commentary</strong>{' '}in Settings → Translations &amp; Lexicons.
              </td>
            </tr>
            <tr>
              <td>A pinned writing</td>
              <td>
                Pin a writing with the pin in the header (<strong>Choose…</strong> →{' '}
                <strong>Writing</strong>) so you can read a draft beside the passage it discusses.
              </td>
            </tr>
            <tr>
              <td>Chat</td>
              <td>
                With AI features enabled, choose <strong>Chat</strong> from the panel’s More menu
                to view, continue and start chats on a paired Mac. Chat covers the panel, with{' '}
                <strong>Back to</strong> the tool beneath it. See{' '}
                <Link href="/docs/ai#paired-devices">Chats from iPhone and iPad</Link>.
              </td>
            </tr>
          </tbody>
        </Table>

        <p>
          Notes and commentary scroll automatically with the passage; choose{' '}
          <strong>Unlink Scroll</strong> to scroll independently. Scripture references inside
          commentary open a preview that pages through every passage cited in the chapter.
          Commentary entries can include tables, figures, images and audio (images download when the
          commentary installs or syncs).
        </p>
        <p>
          Links to other commentary notes open in a sheet with <strong>Back</strong> navigation and
          an <strong>Open in Reader</strong> button to jump to that passage. If a linked note
          belongs to a different chapter, the panel shows a top bar to return to your current
          chapter. Links to books open the target book directly, or show a notice if the module or
          section is missing. Commentary links in your writing and <code>lampbible://</code> links
          from other apps open the same way.
        </p>

        <Callout title="When a series has no volume for a book">
          <p>
            If the selected commentary series does not cover the current book, the panel lets you
            know so you can switch series from <strong>Reader Tools</strong>.
          </p>
        </Callout>

        <h3>Read aloud</h3>
        <p>
          In plan mode, tap the speaker button beside the reader menu to listen using system voices.
          Read aloud announces the reading and each chapter, then reads the verse text without
          headings or verse numbers. You can pause, skip verses, scrub through the reading, and
          enable <strong>Follow Along</strong> to highlight and track the current verse.
        </p>
        <p>
          Non-English translations automatically use a matching language voice and announce local
          book names (or chapter numbers alone for Hebrew, Greek and languages without localised
          names). Playback continues with the screen locked using Lock Screen controls, and follows
          your reading-speed setting.
        </p>
        <p>
          Pick a voice in Settings → Read Aloud (<strong>Automatic</strong> chooses the best
          installed voice, with guidance if you want to download an enhanced voice). For single
          Greek words in lexicons and analysis, <strong>Greek Words</strong> switches between{' '}
          <strong>Classroom (Erasmian)</strong> and <strong>Modern Greek</strong> (requires an
          installed Greek voice). Hebrew words use Strong’s pronunciation respelling.
        </p>

        <h3>Getting around</h3>
        <ul>
          <li>
            <strong>Tap the title</strong> at the top of the reader to pick a book and chapter.
            Books are grouped by testament and category, chapters appear as a grid (plus a{' '}
            <strong>Contents</strong> tab listing section headings where available), and holding a
            chapter lets you jump to a specific verse. Switch translations from the menu at the top.
          </li>
          <li>
            <strong>Pull past the top or bottom</strong> of a chapter to step to the previous or
            next chapter (or plan reading).
          </li>
          <li>
            The bottom toolbar menu switches between a <strong>search</strong> field,{' '}
            <strong>History</strong> (your last 50 chapters, with back and forward buttons),
            chapter/book stepping, and <strong>Readings (Today)</strong> on days with plan readings.
          </li>
          <li>
            <strong>Hide Toolbars</strong> gives you a full-screen page. Toolbars also tuck away
            as you scroll down; tap the compact title, scroll up slightly, or return to the top to
            bring them back.
          </li>
        </ul>

        <h3>Plan mode</h3>
        <p>
          Plan mode steps through your daily readings in order, hiding the bottom toolbar and
          showing your progress in the title (e.g. “· 2 of 3”). Tap the title to open the plan
          sheet, which shows today’s summary, a menu to switch between multiple followed plans, each
          reading’s verse count, estimated time, group reader split, <strong>Quiz</strong> chip,{' '}
          <strong>Choose Passage</strong> and <strong>Exit Plan Mode</strong>. Choosing any other
          passage leaves plan mode.
        </p>
        <p>
          Each reading ends with <strong>Previous Reading</strong> and <strong>Next Reading</strong>{' '}
          buttons (plus a <strong>Quiz Available</strong> card when questions exist). After the last
          reading, <strong>End of the day’s readings</strong> lets you tap <strong>Done</strong> or{' '}
          <strong>Keep Reading</strong> from where you stopped.
        </p>

        <h3>Handing off to another Bible app</h3>
        <p>
          To open plan readings in another app, pick it under <strong>Open Readings In</strong> in
          Settings (supports Accordance, e-Sword LT, Logos, Olive Tree and YouVersion when
          installed). Each plan reading then gains a button to open there. See{' '}
          <Link href="/docs/reading-plans">Reading plans</Link>.
        </p>

        <h3>Appearance</h3>
        <ul>
          <li>
            <strong>Reader text</strong> — open <strong>View Options</strong> in the reader menu to
            set typeface (serif or sans), text size and <strong>Line Spacing</strong> (default: 9
            pt).
          </li>
          <li>
            <strong>Tool panel &amp; sheets</strong> — the tool panel has its own typeface, size and
            line spacing (default: serif, 7 pt), configured from the panel menu (or under{' '}
            <strong>Tool Panel</strong> in View Options when split beside the text). Verse previews,
            lexicon entries and footnote sheets follow these settings; writing uses its own size.
          </li>
          <li>
            <strong>Markers &amp; theme</strong> — toggle <strong>Cross-Reference Markers</strong>{' '}
            in View Options (per-device, on by default; footnote markers always show). Light and
            dark appearance follows iOS.
          </li>
        </ul>
      </Platform>

      <Platform only="mac">
        <h2>On the Mac</h2>

        <h3>Finding a passage</h3>
        <p>
          The toolbar shows your current passage, with inner arrows to step through chapters and
          outer arrows to step through books. Click the passage or press <strong>⌘L</strong> to jump
          anywhere: type a reference like <code>John 3:16</code> and press Return, or pick a
          translation, book and chapter (hold, force-click or press Space on a chapter to pick a
          verse).
        </p>
        <p>
          Typing plain words offers a search; typing a Strong’s number offers its{' '}
          <Link href="/docs/search#analysis">word analysis</Link>. Use Tab and arrow keys to move
          through the picker. Press <strong>⌘K</strong> for <strong>Go to Anything…</strong> to
          search passages, library modules and commands (see{' '}
          <Link href="/docs/mac">Get started on Mac</Link>).
        </p>

        <h3>Tabs and windows</h3>
        <p>
          Press <strong>⌘T</strong> or click <strong>+</strong> below the toolbar to open a new tab
          from a reference, translation picker or <strong>Recently Read</strong>. Drag tabs to
          reorder them, press ⌃Tab / ⌃⇧Tab to switch, or right-click to{' '}
          <strong>Rename Tab…</strong> (custom names persist as you navigate), Duplicate or Close.
          Each tab restores its verse, study column state and Reader Chat on relaunch, and{' '}
          <strong>Reading History</strong> keeps your last 100 locations.
        </p>
        <p>
          Choose <strong>New Reader Window</strong> (⌥⌘N) for an independent window with its own
          tabs and history. Notes and highlights stay synced live across all open windows.
        </p>

        <h3>Layout and text</h3>
        <p>
          Click <strong>Appearance</strong> to switch between{' '}
          <strong>Continuous Paragraph Flow</strong>, <strong>Verse per Line</strong> and{' '}
          <strong>Side by Side</strong>, and to adjust typeface, text size and line spacing. Line
          width scales comfortably with text size, and toolbar buttons show text labels when the
          window is wide enough.
        </p>
        <p>
          Click <strong>+</strong> beside a chapter heading (or choose <strong>Side by Side</strong>{' '}
          in Appearance) to compare up to four translations at once. Use each column’s title menu to
          switch translation, make it primary or remove it. Verses align across differing
          versifications, and each column keeps its own highlights and footnotes. In narrow windows,
          secondary translations stack beneath each verse.
        </p>

        <h3>Marks in the margin</h3>
        <Table>
          <thead>
            <tr>
              <th>Mark</th>
              <th>Means</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>A bar in the margin</td>
              <td>The selected verse</td>
            </tr>
            <tr>
              <td>An orange note in the margin</td>
              <td>Your note on that verse; click to open it</td>
            </tr>
            <tr>
              <td>A purple book in the margin</td>
              <td>Notes from an installed notes module</td>
            </tr>
            <tr>
              <td>A small number in the text</td>
              <td>A translator footnote, opening inline beneath the verse</td>
            </tr>
            <tr>
              <td>An italic letter or † in the text</td>
              <td>
                Cross-references, opening beneath the verse (hide via{' '}
                <strong>Cross-Reference Markers</strong> in Appearance)
              </td>
            </tr>
          </tbody>
        </Table>

        <h3>Verses and words</h3>
        <p>
          Click a verse number to select it (keeping the study column on Notes or Verse if already
          open, or switching to its notes/Verse tab). Select words or click a highlight to show the
          inline bar for <Link href="/docs/highlights#on-the-mac">highlighting</Link>, adding a
          note or <strong>Copy as Citation</strong>, or right-click any verse for the same options.
          In tagged translations, hover over a word to see its Strong’s number in the footer, and
          click to open it in the Lexicon tab.
        </p>

        <h3>The study column</h3>
        <p>
          Click <strong>Study</strong> (⇧⌘I) to open a resizable column beside the text with four
          tabs (collapsing to a pop-up menu when narrow):
        </p>
        <Table>
          <thead>
            <tr>
              <th>Tab</th>
              <th>Shows</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Commentary</td>
              <td>
                Exposition for the chapter from your selected series (including cross-reference
                sets), ordered under outline paths, with untitled notes labelled by verse
              </td>
            </tr>
            <tr>
              <td>Verse</td>
              <td>
                The selected verse’s footnotes, original-language words (with Strong’s numbers,
                lemmas and morphology) and cross-references. Click any Strong’s number for a quick
                popover with <strong>Open in Lexicon</strong>
              </td>
            </tr>
            <tr>
              <td>Notes</td>
              <td>
                Chapter notes, the selected verse’s note, chapter highlights (with{' '}
                <strong>All Highlights</strong> to search them) and installed notes modules
              </td>
            </tr>
            <tr>
              <td>Lexicon</td>
              <td>
                Lexicon lookups by word, lemma or Strong’s number, with audio pronunciation and{' '}
                <strong>Analyse</strong> to open{' '}
                <Link href="/docs/search#analysis">word analysis</Link> right in the column
              </td>
            </tr>
          </tbody>
        </Table>
        <p>
          Commentary and notes scroll in sync with the reader (and scrolling commentary moves the
          reader); turn off <strong>Link Study Tool Scrolling</strong> to decouple them. Hover over
          a truncated outline path to read it in full. Scripture references preview inline with
          buttons to open in the current or a new tab. Commentary notes support tables, figures,
          images, audio and popover footnotes.
        </p>
        <p>
          If a commentary volume has front matter, a link above the chapter opens it in the column
          with a bar to step between sections or return to your chapter (e.g.{' '}
          <strong>Back to John 3</strong>). Internal commentary links scroll to notes in the current
          chapter or open other chapters on their own page with <strong>Open in Reader</strong>.
        </p>

        <h3>Read aloud</h3>
        <p>
          Click <strong>Read Aloud</strong> in the toolbar to listen from the start of the chapter
          or selected verse, with optional verse tracking. Lamp selects a voice matching the
          translation’s language (announcing non-English verses by number only; disabled when no
          system voice exists for a language, such as biblical Hebrew or Koine Greek). Configure
          speed, language voices and <strong>Greek Words</strong> (<strong>Classroom (Erasmian)</strong>{' '}
          or <strong>Modern Greek</strong>) in Settings → Reader.
        </p>
      </Platform>
    </DocPage>
  )
}
