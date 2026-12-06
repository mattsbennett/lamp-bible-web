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
      intro="Create slides on the Mac, then present with your iPhone as a remote."
    >
      <p>
        Create and present decks in Slide Studio on the Mac. Use an iPhone or iPad as a remote
        with speaker notes, or view synced decks on either device.
      </p>

      <Platform only="mac">
        <h2>Slide Studio</h2>
        <p>
          Decks are made in <strong>Slide Studio</strong> on the Mac. Build one from a piece of
          writing with <strong>Build Presentation Deck</strong> in the editor’s toolbar or the Writing
          list, or start with <strong>New Presentation Deck</strong> in the File menu. A deck you
          built from a writing stays linked to it.
        </p>
        <p>
          <strong>Presentations</strong> in the sidebar shows every deck as covers or a list. Filter
          by <strong>All</strong>, <strong>From Writing</strong> or <strong>Standalone</strong>,
          search with <strong>Find a deck</strong>, sort by recent change or title, or start one with{' '}
          <strong>New Deck</strong>. A deck’s menu offers <strong>Open in Slide Studio</strong> and,
          for one built from a writing, <strong>Show Writing</strong>.
        </p>
        <p>
          Use the slide list to reorder, duplicate, hide or delete slides; with the list in focus,
          Delete or Backspace deletes the selected slide, which you can undo. The inspector has two
          panes: <strong>Slide</strong> contains layout previews, the slide’s form,{' '}
          <strong>Skip while presenting</strong>, how it is revealed, its background, theme, design
          and arrangement, and its content; <strong>Deck</strong> sets the title, aspect ratio (16:9
          or 4:3), transition, theme, typefaces and type.
        </p>
        <p>
          Decks save automatically. <strong>Undo Edit</strong> and <strong>Redo Edit</strong> group
          typing into changes. If a deck cannot be saved, for example while its title is empty,
          Lamp keeps a local draft and restores it when reopened. The <strong>Deck</strong> menu
          also lets you save, import, export and delete decks.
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
                Opening and closing slides, optionally with passages under the heading. As a{' '}
                <strong>Statement</strong>, the heading is as large as the slide allows; as a{' '}
                <strong>Word</strong>, a Hebrew or Greek word is set large over its transliteration
                and gloss
              </td>
            </tr>
            <tr>
              <td>Title &amp; Body</td>
              <td>A heading with text, bullets or a numbered list</td>
            </tr>
            <tr>
              <td>Scripture</td>
              <td>A passage with its citation</td>
            </tr>
            <tr>
              <td>Quotation</td>
              <td>A quotation from another source, with its citation</td>
            </tr>
            <tr>
              <td>Columns</td>
              <td>
                Up to four passages or lists to compare, each with its own heading.{' '}
                <strong>Mark where the columns differ</strong> draws in the accent the words a
                column has that another lacks: with two columns, each against the other; with three
                or four, each against the first. A deck file can also mark the first column where
                most others differ from it, or every column against every other, which Slide Studio
                has no control for. A column of more than 500 words marks nothing
              </td>
            </tr>
            <tr>
              <td>Image</td>
              <td>A picture beside the text, or behind the whole slide</td>
            </tr>
            <tr>
              <td>Blank</td>
              <td>Anything else</td>
            </tr>
          </tbody>
        </Table>
        <p>
          <strong>Choose Scripture</strong> inserts a passage and citation from an installed
          translation. Slides display typographic quotation marks and ellipses while preserving your
          source text. Behind the slide, Lamp chooses the colour of the words and covers the picture
          only as far as they need to read; click a
          background picture’s subject to set its <strong>Focus</strong>, which the crop keeps in
          view, or <strong>Centre</strong> to reset it. <strong>Tint</strong> draws a picture in the
          theme’s colours: <strong>Duotone</strong> in its accent and ground, or{' '}
          <strong>Muted</strong>, quieted toward the ground. For a picture behind the slide,{' '}
          <strong>Wash</strong> lays the theme’s ground over the whole picture, darkening or
          lightening it, so the words need less cover, and <strong>Least</strong> finds the least
          wash at which they need none by drawing the slide. You can add accessibility descriptions
          to images.
        </p>
        <p>
          A picture can also move while its slide is presented. Set its <strong>Motion</strong> to{' '}
          <strong>Drift</strong> and it closes in by 3% over a minute and back, too slowly to see
          it move. The picture’s <strong>Add Video</strong> menu, and <strong>Add Content</strong> for a
          new picture, offer:
        </p>
        <ul>
          <li>
            <strong>Looping Video…</strong>, which plays in the picture’s place, silent and
            looping, behind or beside the words.
          </li>
          <li>
            <strong>Clip with Sound…</strong>, which plays once with its sound and holds on its last
            frame. Under <strong>Clip</strong>, <strong>Starts</strong> is{' '}
            <strong>On Click</strong>, as the slide’s last step, or{' '}
            <strong>When the Slide Appears</strong>, and <strong>Start</strong> and{' '}
            <strong>End</strong> trim it in minutes and seconds. Going back stops it, and K or P
            pauses it while presenting.
          </li>
          <li>
            <strong>YouTube or Vimeo…</strong>, a clip played in that site’s own player. It needs
            the internet while you present; without it, the slide shows the picture.
          </li>
        </ul>
        <p>
          The video’s first frame becomes the picture, and <strong>Choose Still…</strong> replaces
          it. Lamp plays .mp4, .mov and .m4v files, and keeps a looping video to 100 MB and a clip
          to 250 MB, since they travel with the deck to every device. It offers to save a copy in
          HEVC, which looks the same in about half the space, up to 4K, or at 1080p where 4K would
          be too large; your original is left as it is. A slide plays one looping video and one
          clip. <strong>Remove Video</strong> and <strong>Remove Clip</strong> keep the picture.
          Thumbnails, Slide Studio, PDFs and Reduce Motion show the picture still. The words over a
          drifting picture read wherever it moves, and over a video they are coloured for the
          range of light and dark it passes through.
        </p>
        <Figure whole caption="A clip on an Image slide: its still in Slide Studio, set to start on a click and play from 0:12 to 1:05.">
          <SlideStudioClipArt />
        </Figure>

        <p>
          To chart a Strong’s number, enter the number and translation. Optionally limit the books
          (such as <code>NT</code> or <code>Matthew-John</code>), rendering, form or grammatical value.
          Group counts by book, section, rendering, form, grammar, translation or associated word.
          Choose bars, columns in Bible order, a chapter grid, proportions, or a headword card above
          book columns. A chart by translation compares every tagged translation; turn on{' '}
          <strong>Include the Hebrew and Greek Texts</strong> in its translation menu to add them.
        </p>
        <p>
          Charts use the same library data as <Link href="/docs/search#analysis">word analysis</Link>{' '}
          and match the slide’s colours. A key marks statistically unusual book frequencies, and a
          caption identifies tags added during module creation. To reuse an analysis figure,
          choose <strong>Add to Deck</strong>: at the end of the tab row for Spread, Compare and
          Companions, or beside the figure in Overview and the Septuagint tab, whose Testaments chart
          counts verses rather than occurrences.
        </p>
        <p>
          Slide Studio checks decks as you edit. Errors prevent saving, exporting and playback.
          Warnings flag low contrast, crowded slides, missing image descriptions and content hidden
          by the layout, but do not block these actions. Contrast is judged where the words stand,
          frame by frame on an arranged slide, and over a video against the range of greys it
          shows. A frame’s rule is drawn in whichever of the theme’s colours reads best, and
          Slide Studio says where none reaches 3:1.
        </p>

        <h3>Themes and backgrounds</h3>
        <p>
          Seven themes, <strong>Lamp Dark</strong>, <strong>Parchment</strong>,{' '}
          <strong>Olive Grove</strong>, <strong>Linen</strong>, <strong>Harbour</strong>,{' '}
          <strong>Vespers</strong> and <strong>Nocturne</strong>, are each shown drawn on your first
          slide. Applying one keeps your typefaces and highlight names, and recolours each highlight
          in the hue it had. <strong>Headings</strong> can take their own typeface, apart from{' '}
          <strong>Body</strong>. A slide’s <strong>Background</strong> can be the theme’s, its{' '}
          <strong>Accent</strong>, <strong>Inverse</strong> or any other colour, for a section
          break; Slide Studio says when the words would be hard to read on it.
        </p>
        <p>
          A slide’s <strong>Theme</strong> is <strong>Deck’s</strong>; <strong>Inverted</strong>,
          the deck’s colours turned over so its words’ colour is the ground; or{' '}
          <strong>Custom</strong>, the slide’s own words’ colour, accent, highlights, typefaces and
          type, laid over the deck’s. In Custom, <strong>Use the Deck’s</strong>, the arrow beside a
          colour, takes it back to the deck’s; a highlight only the slide gives has no deck colour
          to go back to.
        </p>
        <p>
          The Deck pane’s <strong>Type</strong> section sets type by role.{' '}
          <strong>Headings</strong>, <strong>Body</strong>, <strong>Subtitles and Captions</strong>{' '}
          and <strong>Citations</strong> each take a weight; headings, subtitles and captions, and
          citations take a case (<strong>Capitals</strong> or <strong>Small Capitals</strong>) and
          tracking; body text, subtitles and captions take leading. Scripture, quotations and body
          text never take a case, so LORD stays apart from Lord. <strong>Titles in Frames</strong>{' '}
          sets how much larger than its words a frame sets its title, up to 3.5 times. A Custom
          slide theme has the same controls, and what a slide leaves unset is the deck’s.
        </p>
        <Figure
          whole
          caption="The Deck pane draws the deck’s first slide in each theme. This deck is in Parchment, with its headings in System Serif."
        >
          <SlideStudioThemesArt />
        </Figure>

        <h3>Arranged slides</h3>
        <p>
          A slide can carry an arrangement: named frames placed on it, each holding words, or the
          picture or chart its layout draws beside them. An agent writes one into the deck, and a
          design brings its own; Slide Studio neither adds nor moves a frame. The slide still names
          a layout, which a Lamp that draws no arrangement uses instead.
        </p>
        <p>
          On an arranged slide, the <strong>Arrangement</strong> section outlines and names each
          frame on the slide while <strong>Show frames on the slide</strong> is on, never while
          presenting. For the chosen <strong>Frame</strong>, set its <strong>Ink</strong>; its{' '}
          <strong>Backing</strong>, <strong>Auto</strong> to cover the picture only where the words
          need it, <strong>Shade</strong> to always soften it, or <strong>Plate</strong> for a
          panel, with its fit, padding, corners, colour and opacity; and a <strong>Rule</strong>{' '}
          beside, above or below the words. Under each control it says what Lamp made of it where
          the words stand. Each block’s Frame menu moves it to another frame, or{' '}
          <strong>With the Block Before</strong>. Frames grouped to size together, such as a
          table’s cells, step their words down together, and a chart in a frame over a picture
          stands on a solid plate. <strong>Remove Arrangement</strong> lays the slide out by its
          layout again, deleting nothing.
        </p>

        <h3>Designs</h3>
        <p>
          A slide can carry a design: a page drawn from Lamp’s kit, whose still is the slide’s
          picture behind, with frames left for the words. <strong>Add Design</strong>, below the
          slide list, shows nine templates drawn in the deck’s theme and shape:{' '}
          <strong>Statement</strong>, <strong>Section</strong>, <strong>Quote</strong>,{' '}
          <strong>Number</strong>, <strong>Cards</strong>, <strong>Steps</strong>,{' '}
          <strong>Timeline</strong>, <strong>Table</strong> and <strong>Word Study</strong>. Each
          reads in every built-in theme with no cover. Choosing one adds a slide after the selected
          one, with placeholder words in each frame. The slide’s <strong>Design</strong> section
          offers the template’s settings, such as <strong>Ground</strong> (lit or flat),{' '}
          <strong>Glow</strong> and <strong>Grain</strong>, and draws it again as you change one.
        </p>
        <p>
          Nothing else redraws a design: not opening, syncing or importing a deck, a change of
          theme or shape, presenting or export. After such a change, the status bar says how many
          designs are drawn in the old look, and <strong>Redraw Designs</strong> there or in the Deck menu draws every
          design again, as one step to undo. Where a design’s picture is missing, or is no longer
          what its page draws, the Design section says so, with <strong>Draw Again</strong>. An
          agent draws a design with <code>render_design</code>, from a template or a page of its
          own in the writing’s workspace, and pastes what it returns into the deck. Such a page
          stays on the Mac it was written on; elsewhere the design is drawn as stored.
        </p>

        <h3>Timelines, structures and maps</h3>
        <p>
          A list’s <strong>Figure</strong> draws its lines another way:
        </p>
        <ul>
          <li>
            <strong>Timeline</strong>: one event per line, a date, a spaced dash and what happened,
            such as “c. 1000 BC — David king in Jerusalem”. Turn on{' '}
            <strong>Zoom in a few events at a time</strong> for a long one: the slide shows the
            whole timeline, each click moves in and along it, and the last click zooms back out.
          </li>
          <li>
            <strong>Chiasm</strong>: one member per line, lettered A, B … B′, A′ and stepped in
            toward the centre.
          </li>
          <li>
            <strong>Parallel</strong>: lines in pairs, each answered by the line set beneath it.
          </li>
          <li>
            <strong>Map</strong>: one place per line, as OpenBible.info names it, with what the map
            should call it after a dash, such as “Antioch 2 — Pisidian Antioch”. Each line shows
            whether the place was found, with the first verse naming it, is uncertain, or was not
            found, so a name that won’t draw is caught while you write.
          </li>
        </ul>
        <Figure
          whole
          caption="A timeline in Olive Grove, a chiasm in Linen and parallel lines in Nocturne, each written one entry to a line."
        >
          <SlideFiguresArt />
        </Figure>
        <p>
          A map draws the land around its places in the deck’s colours, with lakes, rivers and
          shaded relief, each place marked and named and an uncertain site as an open ring.{' '}
          <strong>Join the places as a route</strong> draws a line from each place to the next, as
          for a journey. Coastlines are today’s. Maps cover Europe and Russia to the Pacific, North
          Africa, the Near East, Arabia and Persia, and credit OpenBible.info and Natural Earth on
          their face; see <Link href="/software-licences">Software licences</Link>. Figures are
          drawn on the text layouts; on a title or in a column the lines stay a list.
        </p>
        <Figure
          whole
          caption="Paul’s first journey as a map, joined as a route. Each line names a place, and the inspector shows the verse that first names it."
        >
          <SlideStudioMapArt />
        </Figure>

        <h3>Revealing a slide</h3>
        <p>
          <strong>Reveal one part at a time</strong> brings in each passage, list item or column on
          a click, and a timeline or map one event or place at a time.{' '}
          <strong>Light up emphasis last</strong> gives emphasised words their colour on a click of
          their own. The inspector says how many clicks the slide takes. Parts still to come are
          laid out in place, so nothing moves as each arrives. The deck’s{' '}
          <strong>Transition</strong> dissolves between slides or cuts, and with Reduce Motion on
          nothing animates.
        </p>
        <h3>Speaker notes from your manuscript</h3>
        <p>
          Enter <strong>Presenter Notes</strong> for each slide, or enable <strong>Follow the writing</strong>.
          For linked notes, set each slide’s <strong>Begins at</strong> phrase. Lamp divides the manuscript
          at those phrases and updates the notes as you edit. A warning appears if a phrase is removed.
        </p>

        <Callout title="Let an agent draft it">
          <p>
            A writing’s <Link href="/docs/ai">agent workspace</Link> includes a skill that builds a
            deck from the writing, checks it and imports it into Slide Studio, ready to edit. For a
            map, it looks up which places will draw, and never invents a location. Where a picture
            cannot carry a moment, such as a model turning or a route being traced, it can write
            an animation, which Lamp draws a frame at a time into a looping video and a still for
            a picture. Nothing the agent wrote runs while you present.
          </p>
        </Callout>

        <h2>Presenting on the Mac</h2>
        <p>
          <strong>Play</strong> presents the deck full screen — on a second display, if one is
          connected — from the slide selected in Slide Studio, or the next one shown if that slide
          is skipped. Hidden slides are skipped.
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
              <td>→, ↓, Page Down, Space, Return, or click</td>
            </tr>
            <tr>
              <td>Previous slide, complete</td>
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
          The pointer hides itself when it sits still. The Mac shows the audience only the slide;
          your notes, the next slide and the time are on the remote.
        </p>
      </Platform>

      <Platform only="ios">
        <h2>The iPhone and iPad remote</h2>
        <p>
          Lamp Bible on an iPhone or iPad can run the presentation, with your speaker notes in front of
          you.
        </p>
        <ol>
          <li>
            On the Mac, choose <strong>Remote</strong> in Slide Studio’s toolbar. It shows a QR code and a
            sixteen-letter code.
          </li>
          <li>
            On the phone, open <strong>Decks</strong> on the home screen and tap the remote button in
            its toolbar. The Mac appears under{' '}
            <strong>Nearby</strong>; choose it, then <strong>Scan QR Code</strong> or type the code.
          </li>
          <li>
            From then on, the phone reconnects to that Mac without pairing again. Either side can
            forget the other.
          </li>
        </ol>
        <p>
          The remote shows the current slide as far into its reveal as the room has seen, the next
          slide when space allows, presenter notes with
          adjustable text size, slide number and elapsed time. Tap the slide or <strong>Next</strong>{' '}
          to advance. Use <strong>Previous</strong> or <strong>Choose slide</strong> to navigate, or
          black out the audience screen, or pause a clip. The remote draws each slide’s pictures from
          the copy of the deck synced to the phone; until it has synced, they are left out.
        </p>

        <Callout title="Same network, encrypted">
          <p>
            The phone and the Mac must be on the same local network, or near enough for peer-to-peer
            discovery. Both apps ask for permission to use the local network. The connection is
            encrypted with a key that comes from pairing, and nothing passes through the internet.
            Pair before the projector is on: anyone who sees the code can pair with that Mac.
          </p>
        </Callout>
      </Platform>

      <h2>Sharing and printing decks</h2>
      <p>
        Decks sync to your other devices, and are edited only on the Mac. Deleting a writing deletes
        the decks built from it, on every device; the Mac names them before it does.
      </p>

      <Platform only="mac">
        <ul>
          <li>
            <strong>Export PDF</strong> in the Deck menu makes a PDF of the slides, one per page
            (<strong>Slides Only…</strong>), or of each slide above its speaker notes for printing
            (<strong>Slides with Speaker Notes…</strong>). Hidden slides are left out, and the
            pages are numbered as the slides are presented.
          </li>
          <li>
            <strong>Export Deck…</strong> saves a <code>.lampdeck</code> file, which another Mac can
            open in Slide Studio with <strong>Import Deck…</strong>. Pictures are not included in
            the file.
          </li>
        </ul>
      </Platform>

      <Platform only="ios">
        <p>
          Open <strong>Decks</strong> on the home screen or <strong>Slide Decks</strong> in the Write
          library’s menu, or tap a document’s <strong>Slides</strong> button. Search decks and the
          writings they came from, filter by <strong>From Writing</strong> or{' '}
          <strong>Standalone</strong>, and sort by recent change or title. Decks display full screen, in landscape on iPhone, with
          presenter notes and a slide list for navigation. A swipe brings a slide’s next part or the
          next slide, swiping back returns to the previous slide complete, and slides dissolve as
          they do on the Mac. Hidden slides are skipped. Drifting pictures, looping videos and
          clips play as they do on the Mac, and a clip has a button to pause it.
        </p>
        <p>
          While sync is on, Settings → <strong>Slide Decks</strong> has{' '}
          <strong>Download Large Presentation Files</strong>, off by default. Videos and clips on
          slides can run to hundreds of megabytes, so until it is on they stay on your server, a
          deck’s card says “Videos not downloaded”, and those slides show their pictures instead.
          To download them for one deck, touch and hold it in Slide Decks and choose{' '}
          <strong>Download Videos</strong>; <strong>Remove Downloaded Videos</strong>, which shows
          their size, deletes this device’s copies.
        </p>
      </Platform>
    </DocPage>
  )
}
