import type { Metadata } from 'next'
import Link from 'next/link'
import { DocPage, Callout, Table } from '@/components/docs/DocPage'

export const metadata: Metadata = {
  title: 'Importing a Bible',
  description:
    'Turn a Bible you already own — USFM, OSIS, Zefania, plain XML or a SWORD module, locked or not — into a Lamp Bible translation module.',
}

export default function Page() {
  return (
    <DocPage
      href="/docs/modules/import-bible"
      title="Importing a Bible"
      intro="Import a Bible file from a publisher, Bible society or SWORD library as a Lamp translation module."
    >
      <h2>Where to start</h2>
      <p>
        Go to Settings → <strong>Module Manager</strong> → <strong>More</strong> → Import Module →{' '}
        <strong>Import a Bible</strong>, and choose a file, a folder or a zip from Files.
        {' '}On a Mac, open <strong>Import or Create Content</strong> (⇧⌘M) and choose{' '}
        <strong>Import a Bible</strong>.{' '}
        Nothing is installed until you have reviewed what was found.
      </p>

      <Callout tone="warn" title="Only Bibles you have the right to use">
        <p>
          Importing makes a converted copy for your own use. Do it only for a Bible you own or
          whose licence permits that copy. Every imported translation is marked as imported by you,
          for personal use, and sharing it with anyone else needs redistribution rights.
        </p>
      </Callout>

      <h2>Formats</h2>
      <Table>
        <thead>
          <tr>
            <th>Format</th>
            <th>What to choose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>USFM</td>
            <td>
              The folder or zip of book files, as Bible societies and Paratext publish them, or a
              single book file
            </td>
          </tr>
          <tr>
            <td>OSIS XML</td>
            <td>The <code>.osis</code> or <code>.xml</code> file</td>
          </tr>
          <tr>
            <td>Zefania XML</td>
            <td>The <code>.xml</code> file</td>
          </tr>
          <tr>
            <td>Plain XML</td>
            <td>
              A <code>&lt;bible&gt;</code> file of books, chapters and verses, such as Beblia’s
            </td>
          </tr>
          <tr>
            <td>SWORD</td>
            <td>The module’s zip, or its whole folder — not the <code>.conf</code> file on its own</td>
          </tr>
        </tbody>
      </Table>

      <p>
        Text is read as UTF-8, falling back to Windows-1252 for older files. If a folder holds
        USFM alongside XML, the USFM is used.
      </p>

      <h3>SWORD modules</h3>
      <p>
        Supported SWORD Bibles use <code>zText</code>, <code>zText4</code>, <code>RawText</code>{' '}
        or <code>RawText4</code> with ZIP compression, OSIS/ThML/GBF/plain-text markup, and KJV
        or NRSV verse numbering. Unsupported inputs produce an explanation. These include
        commentary and dictionary modules, BZIP2 compression, Synodal numbering and TEI markup.
      </p>

      <h3>Locked SWORD modules</h3>
      <p>
        Locked SWORD Bibles require the unlock key supplied with your purchase. Lamp prompts for
        it and shows the publisher’s instructions if available. An invalid key prompts another
        attempt. The key is used once and not stored; the imported module is unlocked.
      </p>

      <h2>The review</h2>
      <p>Before anything is installed, a review shows:</p>
      <ul>
        <li>
          The number of books, chapters and verses found, and the source format.
        </li>
        <li>
          The <strong>Name</strong>, <strong>Abbreviation</strong> and <strong>Language</strong>,
          filled in from the file. Change them here.
        </li>
        <li>
          <strong>Not imported as written</strong>: anything left out or changed, such as books
          outside the 66, verses that appear twice, bridged verses kept under their first number,
          and formatting the app does not know, whose words are kept.
        </li>
        <li>The copyright line the file carries.</li>
      </ul>
      <p>
        These notices describe the conversion and do not block the import.
      </p>

      <h3>Replacing an earlier import</h3>
      <p>
        Importing a Bible with the same abbreviation as one you imported before replaces it, and
        the button says <strong>Replace</strong>. A bundled translation is never replaced: if your
        abbreviation matches one, the import is installed alongside it.
      </p>

      <h2>What carries over</h2>
      <Table>
        <thead>
          <tr>
            <th>Kept</th>
            <th>Not kept</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              Verse text, headings, paragraphs and poetry; words of Christ; supplied words; the
              divine name; Selah; Strong’s numbers and morphology; translators’ footnotes. From
              USFM and OSIS files, also cross-references, footnote styles, heading kinds and the
              poetry lines within a verse, as below
            </td>
            <td>
              Cross-references in Zefania and plain XML, and in SWORD modules not marked up in
              OSIS; books outside the 66, such as the deuterocanon; introductions and other front
              and back matter
            </td>
          </tr>
        </tbody>
      </Table>
      <ul>
        <li>
          <strong>Cross-references</strong>: USFM <code>\x</code> and OSIS{' '}
          <code>{'<note type="crossReference">'}</code> notes. The printed entry is always kept,
          and its passages are linked only where they read exactly.
        </li>
        <li>
          <strong>Footnote styles</strong>: USFM <code>\fq</code>, <code>\fqa</code> and{' '}
          <code>\fk</code> as italic, and <code>\+bd</code>, <code>\+it</code> and{' '}
          <code>\+sc</code> as bold, italic and small capitals; OSIS <code>{'<hi>'}</code> as
          italic, bold or small capitals, and <code>{'<catchWord>'}</code> and{' '}
          <code>{'<rdg>'}</code> as italic. A reference inside a note that reads as exactly one
          passage becomes a link to it.
        </li>
        <li>
          <strong>Heading kinds</strong>: a major division, a psalm’s title, an acrostic letter or
          a speaker, from markup such as USFM <code>\ms</code>, <code>\d</code>, <code>\qa</code>{' '}
          and <code>\sp</code>, or OSIS titles. Zefania captions, and titles in SWORD’s GBF and
          ThML markup, are section headings.
        </li>
        <li>
          <strong>Poetry lines</strong>: USFM <code>\q</code>, <code>\m</code> after{' '}
          <code>\q</code>, and <code>\b</code>; OSIS <code>{'<l>'}</code>.
        </li>
      </ul>
      <p>
        Verse numbers are kept exactly as provided by the source file. Translations that include
        Strong’s numbers support <Link href="/docs/lexicons">word lookups</Link> and Strong’s search
        just like the bundled ones.
      </p>

      <h2>After import</h2>
      <p>
        The translation appears in the translation picker and in search. It is a module like any
        other you installed, so it syncs to your own storage if sync is on — see{' '}
        <Link href="/docs/sync">Sync &amp; backup</Link>. That copy is not encrypted, even if the
        original module was locked.
      </p>
    </DocPage>
  )
}
