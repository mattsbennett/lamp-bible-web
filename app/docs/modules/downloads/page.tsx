import type { Metadata } from 'next'
import Link from 'next/link'
import { DocPage, Callout } from '@/components/docs/DocPage'
import { DownloadList } from '@/components/docs/DownloadList'
import { moduleDownloads, readManifest } from '@/lib/module-downloads'

export const metadata: Metadata = {
  title: 'Downloads',
  description:
    'Installable sample modules of every type, their source JSON, the JSON Schemas, and the SQLite table definitions.',
}

export default function Page() {
  const manifest = readManifest()
  const schemaFiles = Array.from(
    new Map(moduleDownloads.flatMap((m) => m.schemas).map((s) => [s.href, s])).values()
  ).sort((a, b) => a.label.localeCompare(b.label))
  const sqlFiles = moduleDownloads.map((m) => m.sql)

  return (
    <DocPage
      href="/docs/modules/downloads"
      title="Downloads"
      intro="Download sample modules, source JSON, schemas and SQLite table definitions."
    >
      <h2>Sample modules</h2>
      <p>
        Each sample is an installable <code>.lamp</code> file with a few verses or entries.
        Download and open one to import it, or decompress it and inspect the tables in a
        SQLite browser.
      </p>
      <p>
        Each file is named after the module it holds. Keep the name if you pass one on: on iPhone
        and iPad the app reads the module’s identifier from it, and refuses a file whose name and
        contents disagree.
      </p>

      <Callout title="What is in them">
        <p>
          Verse text is from the Berean Standard Bible under its CC0 1.0 public-domain dedication,
          and the lexicon glosses are from public-domain Strong’s data. Commentary, book, notes,
          writing and quiz content was written for these samples. See{' '}
          <Link href="/content-licences">Content licences</Link> for the source records.
        </p>
      </Callout>

      {moduleDownloads.map((m) => (
        <section key={m.id}>
          <h3>
            {m.name}
            {m.editable && <span className="ml-2 text-sm font-normal text-accent">you edit</span>}
          </h3>
          <p>{m.summary}</p>
          <p className="text-muted">{m.sampleContents}</p>
          <DownloadList files={[m.sample, m.source, m.sql, ...m.schemas]} />
        </section>
      ))}

      <h2 id="full-modules">Full modules</h2>
      <p>
        Seven complete modules that Lamp ships with are free to download as standalone{' '}
        <code>.lamp</code> files, from the same{' '}
        <a href="https://github.com/mattsbennett/lamp-bible-web/releases/tag/tske-1.2">release</a>.
        Each is the same edition the apps include. The three UBS handbooks can also be downloaded
        with pictures.
      </p>
      <p>
        <strong>Treasury of Scripture Knowledge, Enhanced</strong> (v1.2): the commentary series
        Lamp ships with, as a standalone <code>.lamp</code> file. It is a raw-DEFLATE-compressed
        SQLite database, so it can be inflated and read with ordinary tools; the release notes give
        a one-line command for it, with its source and what the conversion changes.
      </p>
      <DownloadList
        files={[
          {
            label: 'TSKe.lamp',
            href: 'https://github.com/mattsbennett/lamp-bible-web/releases/download/tske-1.2/TSKe.lamp',
            size: '24 MB',
          },
        ]}
      />
      <p className="text-muted">
        The Treasury of Scripture Knowledge, Enhanced, v1.2. Copyright 2010, Timothy S. Morton
        (www.BibleAnalyzer.com). All Rights Reserved. See the{' '}
        <a href="https://www.bibleanalyzer.com/tske-copy.htm">TSKe terms</a> and the{' '}
        <a href="https://github.com/mattsbennett/lamp-bible-web/releases/tag/tske-1.2">release notes</a>.
      </p>
      <p>
        <strong>UBS Dictionary of the Greek New Testament</strong>{' '}(adapted by Lamp Bible): a Greek
        lexicon keyed by Strong&apos;s numbers, with Louw and Nida&apos;s meanings, their semantic
        domains, verses and translators&apos; notes. Its content tables are those in{' '}
        <code>dictionary.sql</code> below.
      </p>
      <DownloadList
        files={[
          {
            label: 'ubs_greek.lamp',
            href: 'https://github.com/mattsbennett/lamp-bible-web/releases/download/tske-1.2/ubs_greek.lamp',
            size: '2.4 MB',
          },
        ]}
      />
      <p className="text-muted">
        UBS Dictionary of the Greek New Testament, © United Bible Societies, 2023, adapted;
        licensed under{' '}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> and not endorsed
        by the United Bible Societies. See{' '}
        <Link href="/content-licences#lexicons">Content licences</Link> for the full attribution
        and what was changed.
      </p>
      <p>
        <strong>Bible dictionaries:</strong>{' '}the Open Bible Dictionary (Lamp edition), adapted from
        Tyndale&apos;s; Bible Teaching, 50 articles written for Lamp; and three UBS handbooks,
        Animals, Plants and Trees, and Human-made Things in the Bible, adapted. Their content tables
        are those in <code>dictionary.sql</code>, articles included. Some Open Bible
        Dictionary entries point to Bible Teaching, so import the two together.
      </p>
      <DownloadList
        files={[
          {
            label: 'open_bible_dictionary.lamp',
            href: 'https://github.com/mattsbennett/lamp-bible-web/releases/download/tske-1.2/open_bible_dictionary.lamp',
            size: '9.1 MB',
          },
          {
            label: 'open_bible_dictionary-CHANGES.txt',
            href: 'https://github.com/mattsbennett/lamp-bible-web/releases/download/tske-1.2/open_bible_dictionary-CHANGES.txt',
            size: '25 KB',
          },
          {
            label: 'bible_teaching.lamp',
            href: 'https://github.com/mattsbennett/lamp-bible-web/releases/download/tske-1.2/bible_teaching.lamp',
            size: '758 KB',
          },
          {
            label: 'ubs_fauna.lamp',
            href: 'https://github.com/mattsbennett/lamp-bible-web/releases/download/tske-1.2/ubs_fauna.lamp',
            size: '568 KB',
          },
          {
            label: 'ubs_flora.lamp',
            href: 'https://github.com/mattsbennett/lamp-bible-web/releases/download/tske-1.2/ubs_flora.lamp',
            size: '550 KB',
          },
          {
            label: 'ubs_realia.lamp',
            href: 'https://github.com/mattsbennett/lamp-bible-web/releases/download/tske-1.2/ubs_realia.lamp',
            size: '1.2 MB',
          },
        ]}
      />
      <p>
        <strong>The UBS handbooks with pictures:</strong>{' '}the same text as the three above, with
        633 of UBS&apos;s pictures. Import one in place of the edition without pictures. Each
        picture keeps its own licence, given in its caption and listed in{' '}
        <code>ubs-picture-credits.txt</code>. Versions of Lamp Bible released before December 23,
        2026 import the text and leave the pictures out. The pictures are in the{' '}
        <code>module_media</code>{' '}table.
      </p>
      <DownloadList
        files={[
          {
            label: 'ubs_fauna-with-pictures.lamp',
            href: 'https://github.com/mattsbennett/lamp-bible-web/releases/download/tske-1.2/ubs_fauna-with-pictures.lamp',
            size: '64 MB',
          },
          {
            label: 'ubs_flora-with-pictures.lamp',
            href: 'https://github.com/mattsbennett/lamp-bible-web/releases/download/tske-1.2/ubs_flora-with-pictures.lamp',
            size: '104 MB',
          },
          {
            label: 'ubs_realia-with-pictures.lamp',
            href: 'https://github.com/mattsbennett/lamp-bible-web/releases/download/tske-1.2/ubs_realia-with-pictures.lamp',
            size: '109 MB',
          },
          {
            label: 'ubs-picture-credits.txt',
            href: 'https://github.com/mattsbennett/lamp-bible-web/releases/download/tske-1.2/ubs-picture-credits.txt',
            size: '93 KB',
          },
        ]}
      />
      <p className="text-muted">
        Tyndale Open Bible Dictionary Copyright (C) 2023 by Tyndale House Publishers, adapted; the
        three handbooks © United Bible Societies, 2025, adapted; Bible Teaching written for Lamp
        Bible. All are licensed under{' '}
        <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>, apart from the
        pictures, and the adapted editions are not endorsed by Tyndale House Publishers or the United
        Bible Societies. See{' '}
        <Link href="/content-licences#bible-dictionaries">Content licences</Link> for the full
        attributions and what was changed.
      </p>

      <h2>JSON Schemas</h2>
      <p>
        The schemas every module source document validates against. They share common definitions
        for annotations, verse references, metadata and media. Examples are included alongside
        them: three commentaries (a full 2.2 one, a minimal one and a 2.3 one with blocks, media,
        front matter and links), a 3.0 lexicon with nested senses, a 3.1 dictionary of articles, and
        a made-up translation with
        each heading kind, poetry lines, cross-references and a styled footnote.
      </p>
      <DownloadList files={schemaFiles} />

      <h2>SQLite table definitions</h2>
      <p>
        The tables the app expects inside a decompressed <code>.lamp</code>, one file per module
        type, each including the <code>module_format</code> table every module needs. Run them
        with <code>executescript()</code> or <code>sqlite3 &lt; file.sql</code> before inserting
        rows.
      </p>
      <DownloadList files={sqlFiles} />

      {manifest && (
        <>
          <h2>Provenance</h2>
          <p>
            The JSON Schemas here are copies of those in{' '}
            <a href="https://github.com/mattsbennett/lamp-bible-core/tree/main/Schemas">
              lamp-bible-core
            </a>
            , kept in step by a sync script that records the source revision and a SHA-256 for every
            file. These copies were taken on <strong>{manifest.generatedAt}</strong>
            {manifest.source.commit && (
              <>
                {' '}
                from revision{' '}
                <a
                  href={`https://github.com/mattsbennett/lamp-bible-core/tree/${manifest.source.commit}/Schemas`}
                >
                  <code>{manifest.source.commit.slice(0, 12)}</code>
                </a>
              </>
            )}
            .
          </p>
          <p>
            <a href="/modules/manifest.json" download>
              manifest.json
            </a>{' '}
            lists every file with its hash, so you can confirm a download arrived intact.
          </p>
        </>
      )}

      <h2>Related guides</h2>
      <ul>
        <li>
          <Link href="/docs/modules/building">Building a .lamp file</Link> — the mechanics, step by
          step, with the compression details and the mistakes to avoid.
        </li>
        <li>
          <Link href="/docs/modules/authoring">Authoring modules</Link> — verse reference encoding,
          annotation types, and the JSON shape of each module type.
        </li>
        <li>
          <Link href="/docs/modules">The module system</Link> — how modules fit into the app.
        </li>
      </ul>
    </DocPage>
  )
}
