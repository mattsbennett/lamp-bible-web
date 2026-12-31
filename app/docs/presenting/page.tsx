import type { Metadata } from 'next'
import Link from 'next/link'
import { Platform } from '@/components/docs/Platform'
import { DocPage, Callout, Figure, Table } from '@/components/docs/DocPage'
import { SlideFiguresArt, SlideStudioClipArt, SlideStudioMapArt, SlideStudioThemesArt } from '@/components/home/art'

export const metadata: Metadata = {
  title: 'Slides & presenting',
  description:
    'Create slides in Slide Studio on Mac, export PDFs and present with an iPhone or iPad remote and speaker notes.',
}

export default function Page() {
  return (
    <DocPage
      href="/docs/presenting"
      title="Slides & presenting"
      intro="Create slides on the Mac, then present with your iPhone or iPad as a remote."
    >
      <p>
        Create and present decks in Slide Studio on the Mac. Use an iPhone or iPad as a remote
        with speaker notes, or view synced decks on either device.
      </p>

      <Platform only="mac">
        <h2>Slide Studio</h2>
        <p>
          Create decks in <strong>Slide Studio</strong> on the Mac. Build a deck from a document
          with <strong>Build Deck</strong> in the editor toolbar or the document’s menu, or start a
          standalone deck with <strong>File → New Deck</strong>. Decks built
          from a document stay linked to it.
        </p>
        <p>
          <strong>Decks</strong> in the sidebar displays your decks as covers or a list.
          Filter by <strong>All</strong>, <strong>From Writing</strong> or{' '}
          <strong>Standalone</strong>, search with <strong>Find a deck</strong>, sort by recent
          change or title, or start a new one with <strong>New Deck</strong>. Each deck’s menu
          offers <strong>Open in Slide Studio</strong> and, for linked decks,{' '}
          <strong>Show Writing</strong>.
        </p>
        <p>
          Use the slide list to reorder, duplicate, hide or delete slides (press Delete or Backspace
          with the list focused to delete the selected slide, with full Undo support). The inspector
          has two panes:
        </p>
        <ul>
          <li>
            <strong>Slide</strong> — layout previews, slide form,{' '}
            <strong>Skip while presenting</strong>, reveal stepping, background, theme, design,
            arrangement and content.
          </li>
          <li>
            <strong>Deck</strong> — title, aspect ratio (16:9 or 4:3), transition, theme, typefaces
            and typography.
          </li>
        </ul>
        <p>
          Decks save automatically, and <strong>Undo Edit</strong> / <strong>Redo Edit</strong>{' '}
          group typing into clean steps. If a deck cannot be saved (for example, while its title is
          empty), Lamp keeps a local draft and restores it next time you open it. Use the{' '}
          <strong>Deck</strong> menu to save, import, export or delete decks.
        </p>

        <h3>Layouts and content</h3>
        <Table>
          <thead>
            <tr>
              <th>Layout</th>
              <th>For</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Title, Closing</td>
              <td>
                Opening and closing slides, optionally with passages under the heading. The{' '}
                <strong>Statement</strong> variant enlarges the heading to fill the slide;{' '}
                <strong>Word</strong> displays a large Hebrew or Greek word over its transliteration
                and gloss
              </td>
            </tr>
            <tr>
              <td>Title &amp; Body</td>
              <td>A heading with body text, bullets or a numbered list</td>
            </tr>
            <tr>
              <td>Scripture</td>
              <td>A passage with its citation</td>
            </tr>
            <tr>
              <td>Quotation</td>
              <td>A quotation from another source with its citation</td>
            </tr>
            <tr>
              <td>Columns</td>
              <td>
                Up to four passages or lists side by side, each with its own heading.{' '}
                <strong>Mark where the columns differ</strong> highlights words unique to a column
                in the accent colour (comparing two columns against each other, or comparing columns
                2–4 against the first). Columns over 500 words skip diff highlighting
              </td>
            </tr>
            <tr>
              <td>Image</td>
              <td>An image beside text, or filling the slide background</td>
            </tr>
            <tr>
              <td>Blank</td>
              <td>Custom or empty slides</td>
            </tr>
          </tbody>
        </Table>
        <p>
          <strong>Choose Scripture</strong> inserts a passage and citation from any installed
          translation. Slides automatically format typographic quotation marks and ellipses while
          keeping your underlying text intact.
        </p>

        <h3>Images and video</h3>
        <p>
          For background images, Lamp picks a contrasting text colour and dims the image only where
          needed for legibility. Click the image’s subject to set its <strong>Focus</strong> point
          for cropping (or <strong>Centre</strong> to reset it), and add accessibility descriptions
          for any image.
        </p>
        <ul>
          <li>
            <strong>Tint</strong> — recolours the image in the theme’s palette:{' '}
            <strong>Duotone</strong> (accent and background) or <strong>Muted</strong> (softened
            towards the background).
          </li>
          <li>
            <strong>Wash</strong> — overlays the background colour across a full-bleed image to
            darken or lighten it. <strong>Least</strong> calculates the lightest wash that keeps
            text legible without extra shading.
          </li>
          <li>
            <strong>Motion</strong> — set to <strong>Drift</strong> for a slow 3% zoom over one
            minute during playback. Text stays legible as the image moves.
          </li>
        </ul>
        <p>
          Use <strong>Add Video</strong> on an image (or <strong>Add Content</strong> for a new one)
          to attach motion:
        </p>
        <ul>
          <li>
            <strong>Looping Video…</strong> — plays silently on a loop behind or beside your text.
          </li>
          <li>
            <strong>Clip with Sound…</strong> — plays once with audio and holds on its final frame.
            Set <strong>Starts</strong> to <strong>On Click</strong> (as the slide’s last step) or{' '}
            <strong>When the Slide Appears</strong>, and trim with <strong>Start</strong> and{' '}
            <strong>End</strong>. Going back stops playback; press K or P to pause while presenting.
          </li>
          <li>
            <strong>YouTube or Vimeo…</strong> — embeds a clip in the site’s player. Requires an
            internet connection during playback; offline, the slide falls back to the still image.
          </li>
        </ul>
        <p>
          The video’s first frame becomes the still image (replace it with{' '}
          <strong>Choose Still…</strong>). Lamp accepts <code>.mp4</code>, <code>.mov</code> and{' '}
          <code>.m4v</code> files up to 100 MB for loops and 250 MB for clips, and can transcode a
          copy to HEVC (up to 4K, or 1080p if 4K exceeds the limit) without altering your original.
          Each slide supports one looping video and one clip; <strong>Remove Video</strong> and{' '}
          <strong>Remove Clip</strong> leave the still image in place. Thumbnails, Slide Studio,
          PDFs and Reduce Motion display the still image.
        </p>
        <Figure whole caption="A clip on an Image slide: its still in Slide Studio, set to start on a click and play from 0:12 to 1:05.">
          <SlideStudioClipArt />
        </Figure>

        <h3>Word-analysis charts and deck checks</h3>
        <p>
          To chart a Strong’s number, enter the number and translation, optionally filtering by
          books (such as <code>NT</code> or <code>Matthew-John</code>), rendering, form or grammar.
          Group counts by book, section, rendering, form, grammar, translation or companion word,
          and choose from bars, Bible-order columns, a chapter grid, proportions or a headword card
          above book columns. Comparing by translation covers every tagged translation; enable{' '}
          <strong>Include the Hebrew and Greek Texts</strong> in its translation menu to add them.
        </p>
        <p>
          Charts use the same data as <Link href="/docs/search#analysis">word analysis</Link> and
          match your slide colours. A key highlights books where a word appears unusually often or
          rarely, and a caption notes any tags added during module conversion. You can also send any
          analysis chart straight to a slide with <strong>Add to Deck</strong>.
        </p>
        <p>
          Slide Studio validates decks as you edit. Errors block saving, exporting and presenting.
          Warnings flag low contrast, crowded slides, missing alt text or hidden content without
          blocking playback. Contrast is checked directly behind the text (including across the
          brightness range of a video), and rules use whichever theme colour reads best, flagging
          any that fall below 3:1.
        </p>

        <h3>Themes and backgrounds</h3>
        <p>
          Seven built-in themes—<strong>Lamp Dark</strong>, <strong>Parchment</strong>,{' '}
          <strong>Olive Grove</strong>, <strong>Linen</strong>, <strong>Harbour</strong>,{' '}
          <strong>Vespers</strong> and <strong>Nocturne</strong>—preview directly on your first
          slide. Switching themes preserves your typefaces and highlight names while adjusting
          highlight hues to fit. You can choose separate typefaces for <strong>Headings</strong> and{' '}
          <strong>Body</strong>, and override any slide’s <strong>Background</strong> to{' '}
          <strong>Accent</strong>, <strong>Inverse</strong> or a custom colour for section breaks
          (Slide Studio warns if text contrast drops too low).
        </p>
        <p>
          Each slide’s <strong>Theme</strong> defaults to <strong>Deck’s</strong>. Choose{' '}
          <strong>Inverted</strong> to swap the text and background colours, or{' '}
          <strong>Custom</strong> to override the text colour, accent, highlights and typography for
          that slide. In Custom, click <strong>Use the Deck’s</strong> beside any colour to revert
          it.
        </p>
        <p>
          The Deck pane’s <strong>Type</strong> section configures typography by role:{' '}
          <strong>Headings</strong>, <strong>Body</strong>, <strong>Subtitles and Captions</strong>{' '}
          and <strong>Citations</strong> each accept a weight; headings, subtitles, captions and
          citations accept case (<strong>Capitals</strong> or <strong>Small Capitals</strong>) and
          tracking; body text, subtitles and captions accept line spacing. Scripture, quotations and
          body text ignore case transforms so <em>LORD</em> stays distinct from <em>Lord</em>.{' '}
          <strong>Titles in Frames</strong> scales frame titles up to 3.5× their body size.
        </p>
        <Figure
          whole
          caption="The Deck pane previews the first slide in each theme. This deck uses Parchment with System Serif headings."
        >
          <SlideStudioThemesArt />
        </Figure>

        <h3>Arranged slides</h3>
        <p>
          An arranged slide places text, images or charts inside named frames. Arrangements come
          from templates or AI agents; Slide Studio lets you edit frame styling and assign blocks to
          frames, while keeping a fallback layout for older versions of Lamp Bible.
        </p>
        <p>
          Enable <strong>Show frames on the slide</strong> in the <strong>Arrangement</strong>{' '}
          section to outline and label frames while editing (outlines stay hidden during playback).
          For any selected <strong>Frame</strong>, you can set:
        </p>
        <ul>
          <li>
            <strong>Ink</strong> — text colour for that frame.
          </li>
          <li>
            <strong>Backing</strong> — <strong>Auto</strong> (dims the background only where text
            needs contrast), <strong>Shade</strong> (always softens the background) or{' '}
            <strong>Plate</strong> (adds a solid panel with configurable fit, padding, corners,
            colour and opacity).
          </li>
          <li>
            <strong>Rule</strong> — adds a line beside, above or below the text.
          </li>
        </ul>
        <p>
          Each control shows the resolved styling applied behind the text. Move blocks between
          frames using each block’s Frame menu, or group them with{' '}
          <strong>With the Block Before</strong>. Linked frames (such as table cells) scale their
          text together, and charts over images sit on a solid plate.{' '}
          <strong>Remove Arrangement</strong> returns the slide to its standard layout without
          deleting content.
        </p>

        <h3>Designs</h3>
        <p>
          A design is a rendered template background with text frames positioned on top. Click{' '}
          <strong>Add Design</strong> below the slide list to choose from nine templates—
          <strong>Statement</strong>, <strong>Section</strong>, <strong>Quote</strong>,{' '}
          <strong>Number</strong>, <strong>Cards</strong>, <strong>Steps</strong>,{' '}
          <strong>Timeline</strong>, <strong>Table</strong> and <strong>Word Study</strong>—each
          rendered in your deck’s theme and aspect ratio with readable contrast across every
          built-in theme. Selecting one inserts a slide with placeholder text; adjust template
          options such as <strong>Ground</strong> (lit or flat), <strong>Glow</strong> and{' '}
          <strong>Grain</strong> in the <strong>Design</strong> section to redraw it live.
        </p>
        <p>
          Designs stay cached until you change their settings or redraw them. If you later change
          the deck’s theme or aspect ratio, the status bar notes how many designs still use the old
          look and offers <strong>Redraw Designs</strong> (also in the Deck menu, undoable in one
          step). If a design image is missing or out of date, the Design section offers{' '}
          <strong>Draw Again</strong>. AI agents can also render designs via{' '}
          <code>render_design</code> from a built-in template or a custom workspace page; custom
          pages stay on the Mac where they were created, while the rendered image syncs with the
          deck.
        </p>

        <h3>Timelines, structures and maps</h3>
        <p>
          Change a list’s <strong>Figure</strong> setting to render its lines visually:
        </p>
        <ul>
          <li>
            <strong>Timeline</strong> — one event per line with a date, a spaced dash and a
            description (e.g. “c. 1000 BC — David king in Jerusalem”). Enable{' '}
            <strong>Zoom in a few events at a time</strong> on long timelines to step along the
            timeline on each click before zooming back out.
          </li>
          <li>
            <strong>Chiasm</strong> — one element per line, automatically lettered A, B … B′, A′ and
            indented towards the centre.
          </li>
          <li>
            <strong>Parallel</strong> — pairs of lines with each second line indented beneath its
            partner.
          </li>
          <li>
            <strong>Map</strong> — one place per line using OpenBible.info names, with an optional
            display label after a dash (e.g. “Antioch 2 — Pisidian Antioch”). Each line shows
            whether the place matched (with its first biblical reference), is uncertain or was not
            found.
          </li>
        </ul>
        <Figure
          whole
          caption="A timeline in Olive Grove, a chiasm in Linen and parallel lines in Nocturne, each written one entry per line."
        >
          <SlideFiguresArt />
        </Figure>
        <p>
          Maps render terrain, lakes, rivers and shaded relief in your deck’s colours, marking
          uncertain sites with an open ring. Enable <strong>Join the places as a route</strong> to
          connect stops in order. Coastlines are modern, covering Europe and Russia to the Pacific,
          North Africa, the Near East, Arabia and Persia, with OpenBible.info and Natural Earth
          credits shown on each map (see <Link href="/software-licences">Software licences</Link>).
          Figures apply on text layouts; on Title or Columns slides they remain plain lists.
        </p>
        <Figure
          whole
          caption="Paul’s first journey as a map, joined as a route. Each line names a place, and the inspector shows the first verse naming it."
        >
          <SlideStudioMapArt />
        </Figure>

        <h3>Revealing a slide</h3>
        <p>
          <strong>Reveal one part at a time</strong> steps through passages, list items, columns,
          timeline events or map stops on each click. <strong>Light up emphasis last</strong> gives
          emphasised words their highlight colour on a separate click. The inspector shows the total
          clicks for the slide, and hidden parts reserve their space so nothing jumps as items
          appear. Set the deck’s <strong>Transition</strong> to dissolve or cut; Reduce Motion
          disables all animations.
        </p>

        <h3>Speaker notes from your manuscript</h3>
        <p>
          Enter <strong>Presenter Notes</strong> per slide, or enable{' '}
          <strong>Follow the writing</strong> and set each slide’s <strong>Begins at</strong>{' '}
          phrase. Lamp splits your linked manuscript at those phrases and updates speaker notes as
          you edit, warning you if a phrase is removed.
        </p>

        <Callout title="Let an agent draft a deck">
          <p>
            Every document’s <Link href="/docs/ai">agent workspace</Link> includes a skill that
            drafts a deck from your writing, checks it and imports it into Slide Studio. For maps,
            it verifies places against the built-in dataset. When a static image isn’t enough—such
            as rotating a model or tracing a route—the agent can render an animation into a looping
            video and still frame ahead of time, so no generated code runs during playback.
          </p>
        </Callout>

        <h2>Presenting on the Mac</h2>
        <p>
          Click <strong>Play</strong> to present full screen (on a second display, if connected)
          starting from the selected slide, skipping hidden slides.
        </p>
        <Table>
          <thead>
            <tr>
              <th>To</th>
              <th>Press</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Next part or slide</td>
              <td>→, ↓, Page Down, Space, Return or click</td>
            </tr>
            <tr>
              <td>Previous slide (complete)</td>
              <td>←, ↑, Page Up, ⇧Space or Delete</td>
            </tr>
            <tr>
              <td>First / last slide</td>
              <td>Home / End</td>
            </tr>
            <tr>
              <td>Black the screen</td>
              <td>B or .</td>
            </tr>
            <tr>
              <td>Pause or play a clip</td>
              <td>K or P</td>
            </tr>
            <tr>
              <td>Stop</td>
              <td>Esc</td>
            </tr>
          </tbody>
        </Table>
        <p>
          The pointer hides automatically when idle. The audience sees only the slide; your speaker
          notes, next slide and elapsed timer appear on your remote.
        </p>
      </Platform>

      <Platform only="ios">
        <h2>The iPhone and iPad remote</h2>
        <p>
          Control a Mac presentation from your iPhone or iPad with your speaker notes in view:
        </p>
        <ol>
          <li>
            On the Mac, click <strong>Remote</strong> in Slide Studio’s toolbar to display a QR code
            and a 16-letter pairing code.
          </li>
          <li>
            On your iPhone or iPad, open <strong>Library</strong> → <strong>Decks</strong> and choose{' '}
            <strong>Presentation Remote</strong> from the More menu. Select your Mac under <strong>Nearby</strong>, then tap{' '}
            <strong>Scan QR Code</strong> or enter the code.
          </li>
          <li>
            Once paired, your device reconnects automatically without re-pairing. Either device can{' '}
            <Link href="/docs/ai#forgetting-a-pairing">forget the pairing</Link>.
          </li>
        </ol>
        <p>
          The remote shows the current slide (matching the room’s current reveal step), the next
          slide where space allows, resizable speaker notes, slide count and elapsed time. Tap the
          slide or <strong>Next</strong> to advance, use <strong>Previous</strong> or{' '}
          <strong>Choose slide</strong> to jump, black out the screen or pause a video clip. Slide
          images load from the synced copy of the deck on your phone.
        </p>

        <Callout title="Local network and encryption">
          <p>
            Both devices need to be on the same Wi-Fi network (or within peer-to-peer range) with
            Local Network permission enabled. Traffic stays off the internet and is encrypted with a
            key derived from the pairing code. Pair before turning on the projector so nobody else
            can scan the code.
          </p>
        </Callout>
      </Platform>

      <h2>Sharing and printing decks</h2>
      <p>
        Decks sync across your devices and are edited on the Mac. Deleting a document also deletes
        its linked decks across all synced devices (the Mac lists them before confirming).
      </p>

      <Platform only="mac">
        <ul>
          <li>
            <strong>Deck → Export PDF</strong> exports one slide per page (
            <strong>Slides Only…</strong>) or each slide above its speaker notes (
            <strong>Slides with Speaker Notes…</strong>). Hidden slides are excluded and page
            numbers match presentation order.
          </li>
          <li>
            <strong>Deck → Export Deck…</strong> saves a <code>.lampdeck</code> file that another
            Mac can open with <strong>Import Deck…</strong> (images are excluded).
          </li>
        </ul>
      </Platform>

      <Platform only="ios">
        <p>
          Open <strong>Library</strong> → <strong>Decks</strong>, choose <strong>Decks</strong> in the
          Writing library’s More menu, or tap a document’s <strong>Slides</strong> button. Search decks and
          their linked documents, filter by <strong>From Writing</strong> or{' '}
          <strong>Standalone</strong>, and sort by recent change or title. Decks play full screen
          (landscape on iPhone) with speaker notes, a slide list, swipe navigation for reveals and
          slides, dissolves, drifting images, looping videos and playable clips. Hidden slides are
          skipped.
        </p>
        <p>
          Because slide videos can run to hundreds of megabytes, Settings →{' '}
          <strong>Slide Decks</strong> → <strong>Download Large Presentation Files</strong> is off
          by default. Until enabled, videos remain on your sync server and slides show their still
          images instead. Touch and hold any deck in Decks to <strong>Download Videos</strong>{' '}
          for that deck, or <strong>Remove Downloaded Videos</strong> to free local space.
        </p>
      </Platform>
    </DocPage>
  )
}
