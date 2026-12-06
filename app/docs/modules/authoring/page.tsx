import type { Metadata } from 'next'
import Link from 'next/link'
import { DocPage, Callout, Table } from '@/components/docs/DocPage'
import { DownloadList } from '@/components/docs/DownloadList'
import { moduleDownloads } from '@/lib/module-downloads'

export const metadata: Metadata = {
  title: 'Authoring modules',
  description:
    'The JSON schemas for each module type, BBCCCVVV verse references, and the offset-based annotation model shared across all of them.',
}

export default function Page() {
  const schemaFiles = Array.from(
    new Map(moduleDownloads.flatMap((m) => m.schemas).map((s) => [s.href, s])).values()
  ).sort((a, b) => a.label.localeCompare(b.label))

  return (
    <DocPage
      href="/docs/modules/authoring"
      title="Authoring modules"
      intro="Define module content, verse references and text annotations. See Building a .lamp file to compile it."
    >
      <h2>The pipeline</h2>
      <p>
        A module is authored as JSON against a published schema, then converted to SQLite and
        compressed. This page covers the first step — the shape of the JSON. The conversion is on{' '}
        <Link href="/docs/modules/building">Building a .lamp file</Link>.
      </p>

      <pre>
        <code>{`source text  →  module JSON  →  SQLite  →  raw DEFLATE  →  module.lamp
                └── this page ──┘  └──────── building a .lamp ───────┘`}</code>
      </pre>

      <h2>The container, briefly</h2>
      <p>
        A <code>.lamp</code> file is a SQLite database compressed with raw DEFLATE (
        <code>wbits=-15</code>, no header; Lamp packs at zlib level 5, and any level decodes). One
        file holds one module — one translation, one book of a commentary, one highlight set — and
        is named after it. Compression is typically 95% or
        better.
      </p>
      <p>
        The bundled database contains multiple modules, identified by columns in its tables.
        A standalone <code>.lamp</code> identifies its single module in <code>module_format</code>.
        Any <code>module_id</code> columns must use that same ID in every row.
      </p>

      <Callout title="Writing is a special case">
        <p>
          A shared piece of writing may instead be a plain JSON document, or a ZIP bundle containing the
          document plus its images and audio. All three forms use the <code>.lamp</code> extension;
          the app detects which it is on open and previews the contents before importing.
        </p>
      </Callout>

      <h2>Verse references</h2>
      <p>
        Every reference in every schema uses a single integer format, <strong>BBCCCVVV</strong>: two
        digits of book number, three of chapter, three of verse.
      </p>

      <Table>
        <thead>
          <tr>
            <th>Reference</th>
            <th>Value</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Genesis 1:1</td>
            <td>
              <code>1001001</code>
            </td>
          </tr>
          <tr>
            <td>Matthew 1:1</td>
            <td>
              <code>40001001</code>
            </td>
          </tr>
          <tr>
            <td>Ephesians 2:8</td>
            <td>
              <code>49002008</code>
            </td>
          </tr>
        </tbody>
      </Table>

      <p>
        Ranges are expressed as a start and end pair, conventionally <code>sv</code> and{' '}
        <code>ev</code>. Because the encoding sorts correctly as an integer, references can be sorted and queried as integer ranges.
      </p>

      <h2>Annotated text</h2>
      <p>
        Text fields accept a string or an object containing text and offset-based annotations.
        Storing annotations separately lets search, display and speech use the same plain text.
      </p>

      <pre>
        <code>{`{
  "text": "In the beginning God created the heaven and the earth.",
  "annotations": [
    {
      "type": "strongs",
      "start": 7,
      "end": 16,
      "text": "beginning",
      "data": { "strongs": "H7225" }
    },
    {
      "type": "strongs",
      "start": 17,
      "end": 20,
      "text": "God",
      "data": { "strongs": "H430", "lemma": "אֱלֹהִים" }
    }
  ]
}`}</code>
      </pre>

      <p>
        <code>start</code> is inclusive and <code>end</code> exclusive, so{' '}
        <code>text[start:end]</code> must equal the annotation’s own <code>text</code> field. Validators use this match to detect incorrect offsets.
      </p>
      <p>
        Offsets count Unicode code points, as Python <code>str</code> indices do: not UTF-16
        units, bytes or grapheme clusters. A Hebrew word with vowel points counts each point, so{' '}
        <span lang="he">בְּרֵאשִׁית</span> is 11, not 6.
      </p>

      <Callout tone="warn" title="Never count offsets by hand">
        <p>
          Compute them: <code>start = text.find(phrase)</code>. A wrong offset produces a file that
          imports cleanly and tags the wrong words, which is far harder to notice than a file that
          fails outright.
        </p>
      </Callout>

      <p>Annotation types vary a little by schema; the common ones are:</p>

      <Table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Carries</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>strongs</code>
            </td>
            <td>Strong’s number, optional lemma and morphology code</td>
          </tr>
          <tr>
            <td>
              <code>scripture</code>
            </td>
            <td>
              <code>sv</code>, optional <code>ev</code>, or a list of refs. In a book or
              commentary, optionally a <code>target</code>: the commentary note on that passage
            </td>
          </tr>
          <tr>
            <td>
              <code>red-letter</code>
            </td>
            <td>Words of Christ</td>
          </tr>
          <tr>
            <td>
              <code>greek</code> / <code>hebrew</code>
            </td>
            <td>Original-language text, optionally with a Strong’s number</td>
          </tr>
          <tr>
            <td>
              <code>lexicon-ref</code>
            </td>
            <td>Cross-reference to another lexicon entry</td>
          </tr>
          <tr>
            <td>
              <code>link</code>
            </td>
            <td>
              An external URL, or a <code>target</code>: a place in an installed commentary or
              book
            </td>
          </tr>
          <tr>
            <td>
              <code>emphasis</code>
            </td>
            <td>Bold, italic or underline</td>
          </tr>
          <tr>
            <td>
              <code>bold</code> / <code>italic</code>
            </td>
            <td>
              In a commentary or a translation’s footnote, the printed emphasis of the text the span
              covers
            </td>
          </tr>
          <tr>
            <td>
              <code>smallcaps</code>
            </td>
            <td>
              In a book or a translation’s footnote, small capitals over the capitals as written,
              “ORD” in “LORD”
            </td>
          </tr>
        </tbody>
      </Table>

      <h3>Links into a commentary or book</h3>
      <p>
        A <code>link</code> annotation in a book, a 2.3 commentary or a translation’s footnote, or
        a <code>scripture</code> annotation in a book or 2.3 commentary, can carry{' '}
        <code>data.target</code>: a place in an installed module, named by its declared ID, never
        a row.
      </p>
      <ul>
        <li>
          A commentary passage: <code>{'{ sv, ev?, suffix?, unit?, anchor? }'}</code>.{' '}
          <code>unit</code> names a section or pericope by its <code>id</code>; without it the
          target is the note on that passage.
        </li>
        <li>
          A commentary volume’s front matter: <code>{'{ book, section, anchor? }'}</code>, where{' '}
          <code>book</code> is the Bible book number.
        </li>
        <li>
          A book’s section: <code>{'{ kind: "book", module, section, anchor? }'}</code>.
        </li>
      </ul>
      <p>
        <code>kind</code> (<code>commentary</code> or <code>book</code>) and <code>module</code>{' '}
        name another module; left out, the target is in the module the link is in. A translation
        holds no place a link can name, so a footnote’s link always gives both.{' '}
        <code>anchor</code> names a block’s <code>id</code>. Where the module is not installed, the
        words are drawn plain.
      </p>
      <pre>
        <code>{`{
  "type": "link",
  "start": 4,
  "end": 16,
  "text": "the prologue",
  "data": {
    "target": { "kind": "commentary", "module": "MYCOMM", "sv": 43001001, "unit": "prologue" }
  }
}`}</code>
      </pre>

      <h2>The schemas</h2>
      <p>
        Each module type has a JSON Schema, all sharing common definitions for annotations,
        references and metadata; the notes, writing, book and commentary schemas also describe
        media the same way. Every one is downloadable here, along with a worked sample module that
        validates against it. The examples beside them show a 2.3 commentary, a 3.0 lexicon and a
        translation with each heading kind, poetry lines, cross-references and a styled footnote.
      </p>

      <DownloadList files={schemaFiles} />

      <Table>
        <thead>
          <tr>
            <th>Schema</th>
            <th>Shape</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>translation_schema.json</code>
            </td>
            <td>
              Metadata, then books → chapters → verses. Chapters carry headings of several kinds;
              verses carry content, footnotes, cross-references, and paragraph and poetry markers,
              with the lines inside a verse.
            </td>
          </tr>
          <tr>
            <td>
              <code>lexicon_schema.json</code>
            </td>
            <td>
              Entries keyed by identifier, with lemma, transliteration, pronunciation, and senses
              carrying definition, gloss, usage and references. Version 3.0, below, nests senses
              as the source prints them. A Greek entry may also list the Hebrew words the
              Septuagint renders with it.
            </td>
          </tr>
          <tr>
            <td>
              <code>lexicon_mapping_schema.json</code>
            </td>
            <td>
              A map from one keying system to another — Strong’s to BDB, for example, where one key
              may map to several entries.
            </td>
          </tr>
          <tr>
            <td>
              <code>commentary_schema.json</code>
            </td>
            <td>
              One file per book: chapters → sections → pericopae → verse commentary, with footnotes
              and an abbreviations list. Version 2.3, below, adds bodies as blocks, media,
              front-matter sections and links.
            </td>
          </tr>
          <tr>
            <td>
              <code>commentary_series_schema.json</code>
            </td>
            <td>
              Series-level metadata: editor, publisher, preface, abbreviations, bibliography and the
              volume list.
            </td>
          </tr>
          <tr>
            <td>
              <code>book_schema.json</code>
            </td>
            <td>
              A long-form publication: metadata, then sections — front matter, parts, chapters,
              appendices — nesting to any depth, each holding content blocks. A{' '}
              <code>figure</code> block holds a map, chart or diagram with its title, subtitle,
              caption, children, notes and legend. A table cell may span rows and columns, and rows
              and cells may carry labels that a legend names. Footnotes and media are defined once
              for the whole book, and the metadata may name the book’s genre.
            </td>
          </tr>
          <tr>
            <td>
              <code>notes_schema.json</code>
            </td>
            <td>
              A simplified commentary: one file per book, chapters with an introduction and verse
              notes keyed by <code>sv</code>/<code>ev</code>.
            </td>
          </tr>
          <tr>
            <td>
              <code>devotional_schema.json</code>
            </td>
            <td>
              Writing: metadata, summary, and content either as a flat block array or as
              introduction/sections/conclusion, plus footnotes.
            </td>
          </tr>
          <tr>
            <td>
              <code>highlight_schema.json</code>
            </td>
            <td>
              Verses, each with highlight spans carrying start and end character offsets, a style
              and a colour.
            </td>
          </tr>
          <tr>
            <td>
              <code>plan_schema.json</code>
            </td>
            <td>
              Reading assignments by day. <code>meta.source</code> and <code>meta.license</code>{' '}
              name the work a plan follows and its licence, and are kept with it.
            </td>
          </tr>
          <tr>
            <td>
              <code>quiz_schema.json</code>
            </td>
            <td>Questions and answers per reading, graded by age group.</td>
          </tr>
        </tbody>
      </Table>

      <h3>Commentary schema 2.3</h3>
      <p>
        The current version is 2.3 (<code>{'"schemaVersion": "2.3"'}</code>). It keeps the
        chapters → sections → pericopae → verses structure and adds:
      </p>
      <ul>
        <li>
          <code>blocks</code>: a body given as the book schema’s blocks (paragraphs, lists,
          tables, figures, images, audio and headings) on a verse note, a section or a pericope.
          A unit gives <code>blocks</code> or its plain body, not both.
        </li>
        <li>
          <code>media</code>: a top-level list of the pictures and sounds the blocks name, as in a
          book. Each <code>id</code> and <code>filename</code> is one plain name of ASCII
          letters, digits, <code>.</code>, <code>_</code> and <code>-</code>, in no folder.
        </li>
        <li>
          <code>frontMatter.sections</code>:{' '}
          <code>{'[{ id, title, blocks, sections }]'}</code>, nesting to any depth, each{' '}
          <code>id</code> once in the volume.
        </li>
        <li>
          <code>id</code> on a section or pericope, by which a link’s <code>unit</code> names it,
          and <code>title</code> on a verse note, for a printed range that is not one run of
          verses.
        </li>
        <li>
          Links: a <code>link</code> or <code>scripture</code> annotation may carry a{' '}
          <code>data.target</code>, as described above.
        </li>
      </ul>
      <p>
        A 2.3 volume is validated whole against <code>commentary_schema.json</code> and refused if
        any part fails. <code>lamp-module inspect</code> names each failing place by its JSON
        pointer. Outside a source-ordered volume, each section and pericope gives its own{' '}
        <code>sv</code>. Version 2.3 refuses what earlier versions allowed:
      </p>
      <ul>
        <li>
          <code>footnoteIds</code>. Define each note once, in the top-level{' '}
          <code>footnotes</code>, and cite it from the text that shows it, by a{' '}
          <code>footnote_refs</code> marker or a footnote span’s <code>data.footnoteId</code>. A
          note nothing cites is refused.
        </li>
        <li>
          <code>index</code> entries, a split heading’s <code>remainder</code> and{' '}
          <code>textEnd</code>, and a top-level <code>sourceVolumes</code>.
        </li>
        <li>
          The 2.2 front-matter fields: <code>text</code>, <code>content</code>,{' '}
          <code>dedication</code>, the prefaces, <code>introduction</code> and{' '}
          <code>bibliography</code>.
        </li>
      </ul>
      <p>
        A <code>schemaVersion</code> Lamp does not know is an error, not read as the nearest one.
        Versions 2.2 and earlier are read as before: footnotes on the pericope or the verse, or
        2.2’s top-level footnotes listed by <code>footnoteIds</code>, and front matter as its
        named fields. The sample commentary is 2.2; <code>commentary_rich_example.json</code>{' '}
        shows each 2.3 form.
      </p>
      <p>
        A commentary converted from print can be source-ordered: a pericope gives{' '}
        <code>content</code> instead of <code>verses</code>, an ordered array of typed entries,
        such as headings, translations, commentary and paragraphs, each recording its source
        location. A 2.3 volume says so with <code>{'"extraction": { "sourceTracked": true }'}</code>.
        Preserve source order; the app does not regroup entries by role or verse.
      </p>
      <p>
        Volumes display <code>meta.title</code>, falling back to <code>meta.name</code>; one is
        required. <code>meta.description</code> stores the volume description, except in a
        series, which refuses it on a 2.3 volume. In 2.2, <code>sourceVolumes</code> is checked
        at build time and not stored in the compiled module.
      </p>

      <h3>Lexicon schema 3.0</h3>
      <p>
        Version 3.0 (<code>{'"schemaVersion": "3.0"'}</code>) carries a lexicon’s senses as its
        source prints them: numbered points, lettered points under them, and so on.
      </p>
      <ul>
        <li>
          A sense may hold <code>senses</code>, those printed under it in print order, up to eight
          levels deep, and a <code>label</code>, the mark printed for it (<code>1.</code>,{' '}
          <code>a.</code>, <code>Qal</code>), not repeated in its text. A summary or popover reads
          the top-level senses, so the first carries the head gloss and part of speech.
        </li>
        <li>
          Every object is closed: a field the schema does not name is refused. A sense’s{' '}
          <code>id</code> is a required string, unique in its entry across the whole tree.
        </li>
        <li>
          <code>meta.keyType</code> and <code>meta.language</code> are required, and a key is
          printable ASCII without spaces.
        </li>
        <li>
          An annotation’s <code>text</code> is required and must equal the words its offsets
          cover. <code>emphasis</code> is bold or italic; underline is not accepted.
        </li>
        <li>
          Refused: a key that reads as a Strong’s number in a dictionary whose{' '}
          <code>keyType</code> is <code>headword</code>, since a Strong’s lookup never opens it,
          and two keys that differ only in case.
        </li>
      </ul>
      <p>
        Any later version, 3.1 included, is refused. Versions 2.1 and earlier are read as before:
        the two key faults are warnings there, and nested senses and labels are read but not
        checked. <code>lexicon_example.json</code> shows each 3.0 form.
      </p>

      <h3>A book’s genre</h3>
      <p>
        A book may name its genre in <code>meta.genre</code>, by ID. The bundled library lists the
        genres in two groups, and the module needs only the ID:
      </p>
      <ul>
        <li>
          <strong>Bible and Faith</strong>: <code>first-principles</code>,{' '}
          <code>bible-exposition</code>, <code>prophecy</code>, <code>ecclesial-life</code>,{' '}
          <code>answering-challenges</code>
        </li>
        <li>
          <strong>Wider Reading</strong>: <code>history</code>, <code>science</code>,{' '}
          <code>technology-and-the-future</code>, <code>philosophy-and-worldviews</code>,{' '}
          <code>biography-and-memoir</code>
        </li>
      </ul>
      <p>
        The field is optional. The sample book names <code>bible-exposition</code>.
      </p>

      <h2>Worked example: a translation</h2>
      <pre>
        <code>{`{
  "meta": {
    "schemaVersion": "1.0",
    "id": "MYBIBLE",
    "type": "translation",
    "name": "My Bible",
    "abbreviation": "MYBIBLE",
    "language": "en",
    "textDirection": "ltr",
    "translationPhilosophy": "formal",
    "versification": "standard",
    "features": { "strongs": true, "morphology": true }
  },
  "books": [
    {
      "id": "Gen",
      "name": "Genesis",
      "number": 1,
      "testament": "OT",
      "chapters": [
        {
          "chapter": 1,
          "headings": [{ "text": "The Creation", "beforeVerse": 1, "level": 1, "kind": "section" }],
          "verses": [
            {
              "v": 1,
              "ref": 1001001,
              "content": { "text": "At first, God made the sky and the land.", "annotations": [] },
              "paragraph": true,
              "crossReferences": [
                { "label": "a", "offset": 40, "refs": [{ "sv": 43001001, "ev": 43001003 }], "text": "John 1:1-3" }
              ]
            }
          ]
        }
      ]
    }
  ]
}`}</code>
      </pre>

      <h3>Headings, lines, cross-references and footnotes</h3>
      <Table>
        <thead>
          <tr>
            <th>Field</th>
            <th>Holds</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>headings[].kind</code>
            </td>
            <td>
              <code>section</code> (the default), <code>division</code>,{' '}
              <code>superscription</code> (a psalm’s title given as a heading),{' '}
              <code>acrostic</code>, <code>speaker</code> or <code>note</code>. A kind a reader
              does not know is drawn as a section.
            </td>
          </tr>
          <tr>
            <td>
              <code>poetry.lines</code>
            </td>
            <td>
              <code>{'[{ offset, indent, stanzaBreak? }]'}</code>: where each line inside the verse
              begins, offsets strictly ascending. <code>indent: 0</code> is a line set flush after
              a poetry line. Give it only where it says more than <code>poetry.indent</code>: more
              than one line, or a first line that starts after the verse’s first words.
            </td>
          </tr>
          <tr>
            <td>
              <code>crossReferences</code>
            </td>
            <td>
              <code>{'[{ label?, offset, refs: [{ sv, ev? }], text? }]'}</code>: the marker’s
              offset, the passages in the translation’s own numbering, and the entry as printed.{' '}
              <code>refs</code> may be empty where only the printed text is kept.
            </td>
          </tr>
          <tr>
            <td>
              <code>footnotes[].content</code>
            </td>
            <td>
              A string, or annotated text with <code>italic</code>, <code>bold</code>,{' '}
              <code>smallcaps</code>, <code>scripture</code> (<code>{'{ sv, ev? }'}</code>) and{' '}
              <code>link</code> (<code>{'{ target }'}</code>) spans, offsets counted into the
              note’s own text.
            </td>
          </tr>
        </tbody>
      </Table>

      <h3>Verses numbered differently</h3>
      <p>
        <code>meta.versification</code> names the numbering scheme the translation follows. Where
        it places some verses differently from that scheme, list them in{' '}
        <code>meta.versificationMappings</code> as Paratext mapping lines, from the translation’s
        own numbering to the scheme’s. The bundled World English Bible ends Romans 14 with the
        doxology the English numbering places at 16:25–27, so it declares{' '}
        <code>{'"versificationMappings": ["ROM 14:24-26 = ROM 16:25-27"]'}</code>. Lamp follows
        these lines when it pairs one translation’s verses with another’s.
      </p>

      <h3>Translation identifiers</h3>
      <p>
        The identifier must be unique across installed modules, since it is what highlights, notes
        and settings refer to, so keep it once people are using the module. The name and
        abbreviation are what the reader shows, and need no marker for Strong’s tagging:{' '}
        <code>features.strongs</code> says whether a translation has it. The bundled translations
        are keyed by their abbreviations (<code>BSB</code>, <code>KJV</code>). Earlier releases
        keyed the Strong’s-tagged ones with a trailing <code>s</code> (<code>BSBs</code>,{' '}
        <code>KJVs</code>), and the apps still find notes and highlights saved under those.
      </p>

      <h3>Annotations added at build time</h3>
      <p>
        Record annotations added during conversion in <code>meta.sourceTexts.annotations</code>.
        Each entry identifies the <code>part</code> (<code>strongs</code> for Strong’s numbers or{' '}
        <code>forms</code> for original-language spellings), a citable <code>source</code> and the{' '}
        <code>method</code> used.
      </p>
      <p>
        Lamp combines source and method into a sentence: “Greek spellings in BSB come from{' '}
        <em>source</em>, <em>method</em>.” Write the method as a lowercase clause without a final
        full stop. The bundled BSB uses this field to record that its spellings were copied
        from BSB translation tables by matching each verse’s Strong’s numbers.
      </p>
      <p>
        Where a part has several sources, each covering only some words, give each entry a{' '}
        <code>scope</code> in the same style, such as <code>most words</code>. Lamp then lists them
        under one sentence, “Strong’s numbers in LXX come from two sources:”, with one line for each
        that begins with its scope. The bundled Septuagint credits one source for most words and
        another for names the New Testament does not use.
      </p>

      <h2>Worked example: highlights</h2>
      <p>
        This one marks the words <em>God made</em> in the example above, beginning at character 10
        and ending at 18.
      </p>
      <pre>
        <code>{`{
  "meta": {
    "schemaVersion": "1.0",
    "id": "my_highlights",
    "type": "highlights",
    "name": "My Highlights",
    "translationId": "MYBIBLE"
  },
  "verses": [
    {
      "ref": 1001001,
      "highlights": [
        { "sc": 10, "ec": 18, "style": 0, "color": "FFE066" }
      ]
    }
  ]
}`}</code>
      </pre>
      <p>
        <code>sc</code> and <code>ec</code> are character offsets within the verse text of the named
        translation, start inclusive and end exclusive. <code>style</code> is 0 for a filled
        highlight, 1 for a solid underline, 2 for dashed and 3 for dotted. <code>color</code> is a
        hex code, written without the <code>#</code>.
      </p>
      <p>
        Use <code>meta.setId</code> when the set’s identity differs from its module ID. For example,
        the default set is <code>personal-highlights:&lt;translation&gt;</code>, but module IDs cannot
        contain colons. The filename still uses <code>meta.id</code>; <code>highlight_meta.id</code>{' '}
        stores the set ID. Without <code>setId</code>, the module ID identifies the set.
      </p>

      <Callout tone="warn" title="Offsets are tied to exact wording">
        <p>
          A highlight module is only meaningful against the translation it names, and against the
          same edition of it. This is why highlight sets are per translation rather than global.
        </p>
      </Callout>

      <h2>Media</h2>
      <p>
        Notes, writing, books and 2.3 commentaries list media once in the top-level{' '}
        <code>media</code> array and reference items by ID. Markdown exports store files in a
        neighbouring <code>media/</code> folder with UUID-prefixed names. Shared writing packages
        include media in the ZIP. A compiled <code>.lamp</code> holds the references, and the files
        sync separately. A book or commentary <code>.lamp</code> being shared may also carry its
        files, in a <code>module_media</code> table: see{' '}
        <Link href="/docs/modules/building">Building a .lamp file</Link>.
      </p>
      <p>
        Image formats: JPEG, PNG, GIF, WebP and HEIC. Audio formats: M4A (recommended), MP3, WAV,
        AAC and OGG.
      </p>

      <h2>Building and installing</h2>
      <p>
        To compile valid JSON, create the tables, insert rows, compress with raw DEFLATE and verify
        the result. For table definitions and a reference implementation, see{' '}
        <Link href="/docs/modules/building">Building a .lamp file</Link>.
      </p>
      <p>
        A working sample module of each type, with its source JSON, is on{' '}
        <Link href="/docs/modules/downloads">Downloads</Link>. Starting from one of those is usually
        faster than starting from the schema.
      </p>

      <Callout tone="warn" title="Rights">
        <p>
          Module creation and redistribution require permission to use the source content.
          Create a module only from content you made, content that is public domain where you use
          it, or content whose licence expressly permits the copying and conversion. Share a module
          only when you also have redistribution rights, and preserve every required credit,
          licence notice, source offer and share-alike term. Bundled-content examples are listed
          under <Link href="/content-licences">Content licences</Link>.
        </p>
      </Callout>
    </DocPage>
  )
}
