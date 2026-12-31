import type { Metadata } from 'next'
import Link from 'next/link'
import { Platform } from '@/components/docs/Platform'
import { DocPage, Callout, Table } from '@/components/docs/DocPage'

export const metadata: Metadata = {
  title: 'Writing',
  description:
    'Long-form writing in Lamp Bible: a visual and Markdown editor with scripture quotes, footnotes, tables, images and recorded audio, plus present mode, sharing and Markdown export.',
}

export default function Page() {
  return (
    <DocPage
      href="/docs/writing"
      title="Writing"
      intro="Write devotionals, studies, prayers and talks with scripture links, footnotes and media."
    >
      <h2>Writing versus notes</h2>
      <p>
        <Link href="/docs/notes">Notes</Link> attach to specific verses or chapters. Writing is for
        standalone documents with linked scripture references.
      </p>

      <h2>Metadata</h2>
      <p>Organise and filter your documents with these fields:</p>
      <ul>
        <li>
          <strong>Title, subtitle and author</strong>.
        </li>
        <li>
          <strong>Date</strong> — any date you assign, independent of file creation time.
        </li>
        <li>
          <strong>Category</strong> — one per document: Devotional, Exhortation, Reflection, Study,
          Prayer, any category you’ve used before, or a custom label (choose{' '}
          <strong>Custom…</strong> on iPhone and iPad).
        </li>
        <li>
          <strong>Tags</strong> — filterable in the Writing library and{' '}
          <Link href="/docs/search">Search</Link>.
        </li>
        <li>
          <strong>Series</strong> and <strong>key scriptures</strong> — clickable verse references
          shown at the top of the document, set on Mac or via Markdown import.
        </li>
      </ul>

      <h2>Footnotes</h2>
      <p>
        Footnotes number automatically in order of first reference while keeping your original
        Markdown labels (such as <code>[^1]</code>, <code>[^lewis]</code> or <code>[^2a]</code>).
        Repeated markers link to the same note.
      </p>

      <Platform only="ios">
        <h2>On iPhone and iPad</h2>

        <h3>The library</h3>
        <p>
          Open <strong>Library</strong> → <strong>Writing</strong> to browse your documents. Search
          by title, subtitle or tag, sort by date, title or last modified, and open the More menu for
          tag, category and date filters, <strong>Decks</strong>, export and{' '}
          <strong>Import Writing</strong> (accepting <code>.lamp</code> files or Markdown
          files/folders with a <Link href="/docs/import-export#writing-import">preview step</Link>).
          Pull down to sync.
        </p>
        <p>
          Each collection is a <Link href="/docs/modules">module</Link>. You start with My Writing;
          create additional collections in Module Manager and switch between them from{' '}
          <strong>Module</strong> in the library’s More menu.
        </p>

        <h3>The editor</h3>
        <p>
          Switch between five modes using the mode button at the bottom of the screen:
        </p>
        <Table>
          <thead>
            <tr>
              <th>Mode</th>
              <th>For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Read</td>
              <td>Reading formatted text with its own text size and clickable web/email links</td>
            </tr>
            <tr>
              <td>Visual Edit</td>
              <td>Writing with a formatting toolbar</td>
            </tr>
            <tr>
              <td>Markdown Edit</td>
              <td>Editing raw Markdown directly</td>
            </tr>
            <tr>
              <td>Present</td>
              <td>Delivering a talk full screen (see below)</td>
            </tr>
            <tr>
              <td>Edit Metadata</td>
              <td>Editing title, author, date, category and tags</td>
            </tr>
          </tbody>
        </Table>
        <p>
          Your original Markdown is preserved when switching modes. Changes auto-save a few seconds
          after you stop typing, with a toolbar icon showing sync status. Lamp never overwrites a
          newer copy: if a document changes on another device or via an assistant while you edit,
          your edits are saved separately as “<em>title</em> (your edits)”.
        </p>

        <h3>Other files</h3>
        <p>
          Companion files added to a document on Mac (such as outlines, notes or sources) sync to
          iPhone and iPad and open from the <strong>Files</strong> button in the bottom bar.
          Markdown files open in the same reader/editor with links, footnotes and images (tap{' '}
          <strong>Edit</strong> for visual editing or <strong>More</strong> →{' '}
          <strong>Edit Markdown Source</strong> for raw text); plain-text files open in a simple
          reader. Files you only read are never rewritten, and conflicting edits offer to save a
          copy. Use <strong>Add File</strong> to create a companion file; deleting one syncs across
          all devices.
        </p>

        <h3>Asking the assistant</h3>
        <p>
          With AI features enabled and your device{' '}
          <Link href="/docs/ai#paired-devices">paired with a Mac</Link> that syncs the same library,
          tap the speech-bubble button in the bottom bar to open{' '}
          <strong>Ask the Assistant</strong>. Lamp syncs your
          latest edits to your Mac, sends your question and selected text to the writing assistant
          (tap the header row to choose provider, model and effort), and brings edits back on the
          next sync.
        </p>
        <p>
          With <strong>Mark the assistant’s changes for review</strong> enabled in Settings → AI
          Features, assistant edits stay highlighted in Visual Edit and companion files (Read mode
          hides review marks). Tap ✓ beside a paragraph to clear its marks, or use the bottom review
          bar for <strong>Next Change</strong>, <strong>Previous Change</strong>,{' '}
          <strong>Mark Selection as Reviewed</strong>, <strong>Mark All as Reviewed</strong> and{' '}
          <strong>Restore Original Wording</strong>. See{' '}
          <Link href="/docs/ai#review">Reviewing the assistant’s changes</Link> for full details.
        </p>

        <h3>What the visual editor offers</h3>
        <Table>
          <thead>
            <tr>
              <th>Element</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Paragraphs and headings</td>
              <td>Three heading levels for structuring a document</td>
            </tr>
            <tr>
              <td>Bold, italic, underline and strikethrough</td>
              <td>
                Underline and strikethrough are in the <strong>Text Style</strong> menu (or ⌘U /
                ⇧⌘X with a hardware keyboard); inline code uses Markdown syntax
              </td>
            </tr>
            <tr>
              <td>Lists</td>
              <td>Bulleted or numbered, with indent and outdent for nesting</td>
            </tr>
            <tr>
              <td>Scripture quote</td>
              <td>A passage from any installed translation, with citation</td>
            </tr>
            <tr>
              <td>Regular quote</td>
              <td>A standard blockquote for non-scripture sources</td>
            </tr>
            <tr>
              <td>Divider</td>
              <td>A horizontal section break</td>
            </tr>
            <tr>
              <td>Table</td>
              <td>Up to 10 rows and 6 columns, with an optional header row</td>
            </tr>
            <tr>
              <td>Link</td>
              <td>A web address, scripture reference or Strong’s number</td>
            </tr>
            <tr>
              <td>Footnote</td>
              <td>Inserted at the cursor (see below)</td>
            </tr>
            <tr>
              <td>Image</td>
              <td>From Photos, the camera or Files</td>
            </tr>
            <tr>
              <td>Audio</td>
              <td>Recorded in the app or imported from Files</td>
            </tr>
          </tbody>
        </Table>
        <p>
          The formatting bar groups text styles, headings, indentation, bold, italic, lists, quotes
          and links. Tap <strong>+</strong> to insert footnotes, dividers, tables, images or audio.
        </p>

        <h3>Inserting scripture</h3>
        <p>
          Choose <strong>Scripture Quote</strong>, pick a translation, book, chapter and verse
          range, choose whether to include verse numbers, and preview before inserting. To cite a
          passage without quoting it, insert a scripture <strong>Link</strong>, which opens a
          passage preview in Read and Present modes.
        </p>

        <h3>Footnotes</h3>
        <p>
          <strong>Footnote…</strong> inserts a marker and its note together (a single Undo removes
          both). While editing, tap a marker to jump to its note and tap the note number to return.
          Notes support multiple lines, bold, italic and links.
        </p>

        <h3>Images and audio</h3>
        <p>
          Images stay at full resolution and open full screen on tap. Choose{' '}
          <strong>Record Audio</strong> to record AAC audio with a timer and live waveform, or
          import M4A, MP3, WAV and AAC files. Tap any audio block to play or pause.
        </p>

        <h3>Present mode</h3>
        <p>
          Present mode scales text by your chosen multiplier, increases line spacing and hides
          footnotes and links. Reading and presenting text sizes are independent of the Bible
          reader.
        </p>
        <Callout title="Slides">
          <p>
            When a Mac-created slide deck syncs, its linked document shows a <strong>Slides</strong>{' '}
            button on iPhone and iPad. See{' '}
            <Link href="/docs/presenting">Slides &amp; presenting</Link>.
          </p>
        </Callout>

        <h3>Sharing</h3>
        <p>
          <strong>Share Writing File</strong> exports a single document via the share sheet as a{' '}
          <code>.lamp</code> file—automatically packaged as plain JSON if text-only, or a ZIP
          bundle when it includes images or audio. <strong>Share as Markdown</strong> exports text
          only. Opening a shared <code>.lamp</code> file on an iPhone or iPad previews it and lets
          you choose a target collection.
        </p>
        <p>
          Lamp Bible on the Mac can’t open a file made with Share Writing File. To work on the same
          piece there, <Link href="/docs/sync">sync</Link> your library, or share it as Markdown and
          import the text.
        </p>

        <Callout title="Markdown collection export">
          <p>
            Export entire collections to Markdown: one file per document with a media folder, or one
            combined file of text. See <Link href="/docs/import-export">Import &amp; export</Link>.
          </p>
        </Callout>

        <h3>Reading beside the text</h3>
        <p>
          Pin a writing in the reader’s tool panel, with the pin in its header (
          <strong>Choose…</strong> → <strong>Writing</strong>), so it sits beside the passage it
          discusses. See <Link href="/docs/reader">The reader</Link>.
        </p>
      </Platform>

      <Platform only="mac">
        <h2>On the Mac</h2>
        <p>
          Choose a document in the <strong>Writing</strong> list and it opens in the editor, ready to
          type. The list stays beside it until you open the Assistant or the window is narrow; then{' '}
          <strong>List</strong> brings it back. Press ⇧⌘N for a new document. A document can also have
          a window of its own, where <strong>Done</strong> (⇧⌘E) finishes editing. Each document edits
          in one place at a time.
        </p>
        <p>Beyond the iPhone and iPad features, the Mac editor adds:</p>
        <ul>
          <li>
            <strong>Visual and Markdown modes</strong> — switch freely at any time. The status bar
            shows live word count (click to toggle <strong>All words</strong> vs{' '}
            <strong>Without headings and footnotes</strong>, or view selection count) plus silent
            and read-aloud time estimates.
          </li>
          <li>
            <strong>Find and replace</strong> — ⌘F / ⌥⌘F in either mode, with{' '}
            <strong>Aa</strong> (Match Case) and <strong>ab</strong> (Whole Words) toggles.
          </li>
          <li>
            <strong>Details</strong> — edit title, subtitle, author, date, tags, category, series
            and order, key scriptures, summary and footnotes.
          </li>
          <li>
            <strong>Formatting &amp; Insert</strong> — underline (⌘U) and strikethrough (⇧⌘X) in the
            format bar, plus an <strong>Insert</strong> menu for <strong>Scripture Link</strong>{' '}
            (using the verse selected in the reader), inline popover <strong>Footnotes</strong>{' '}
            (with <strong>Remove</strong> deleting marker and note together),{' '}
            <strong>Image or Audio File…</strong> and <strong>Record Audio…</strong>.
          </li>
          <li>
            <strong>Revision History</strong> — step back through changes or restore earlier
            versions.
          </li>
          <li>
            <strong>Companion files</strong> — add outlines or research notes via{' '}
            <strong>Workspace → New Markdown File…</strong> or <strong>+</strong> in the tab bar
            beside <strong>Main Prose</strong>. Close any tab with ⌘W (when multiple tabs are open)
            and reopen from <strong>Workspace → This Writing’s Files</strong>. The Workspace menu
            also offers <strong>Open Other File…</strong>,{' '}
            <strong>Reveal Workspace in Finder</strong> and <strong>Move to Trash…</strong> (which
            deletes custom files across all synced devices). If an open file changes externally, a
            banner lets you choose <strong>Use the File’s Version</strong> or{' '}
            <strong>Keep Mine</strong>.
          </li>
          <li>
            <strong>Assistant</strong> — work alongside an AI agent with{' '}
            <Link href="/docs/ai#review">review marks</Link> on edited passages (see{' '}
            <Link href="/docs/ai">AI features</Link>).
          </li>
        </ul>

        <h3>Browsing, previewing and exporting</h3>
        <p>
          Documents auto-save after you pause typing (⌘S saves immediately). The Writing list offers
          search, category chips with counts, collection/series filtering and{' '}
          <strong>Sort and Group</strong>, showing an excerpt, date and reading time per row.
        </p>
        <p>
          Writing in a read-only module, or a document you are editing in another window, opens in
          a read-only preview instead. It shows formatted prose with footnotes, clickable web/email
          links, a metadata bar and a file menu to read <strong>Main Prose</strong> or any companion
          file in place (press ⌘F to search). Its controls step between documents, pin or share the
          document, adjust text appearance or enter <strong>Present</strong> mode full screen.
        </p>
        <p>
          If a newer version syncs from another device while a document is open, Lamp updates it
          immediately unless you have unsaved edits—in which case your edits are preserved in a
          separate copy (“<em>title</em> (your edits)”) accessible via{' '}
          <strong>Open Your Edits</strong> in the status bar. Export a document in My Writing as{' '}
          <code>.lamp</code> from its menu, or any collection as Markdown from Modules. Both have the
          text only, <Link href="/docs/import-export#media">without images and audio</Link>. Deleting
          a document also deletes its linked slide decks (listed before confirmation).
        </p>
      </Platform>
    </DocPage>
  )
}
