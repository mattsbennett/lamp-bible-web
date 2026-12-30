import type { Metadata } from 'next'
import Link from 'next/link'
import { DocPage, Callout, Table } from '@/components/docs/DocPage'

export const metadata: Metadata = {
  title: 'Bundled content',
  description:
    'The translations, lexicons, Bible dictionaries, cross-references and reading plans in Lamp Bible, and the rights basis for each.',
}

export default function Page() {
  return (
    <DocPage
      href="/docs/included-content"
      title="Bundled content"
      intro="The offline library in the current release: ten translations, five lexicons, five Bible dictionaries, two cross-reference sets, three reading plans and a quiz module. The King James Version is a free download where Lamp offers it."
    >
      <h2>Translations</h2>
      <p>
        Rights vary by translation. Strong’s-tagged texts support word-level lexicon lookups:
        BSB, the Hebrew <code>TAHOT</code>, Greek <code>TAGNT</code> and Greek Septuagint{' '}
        <code>LXX</code>. The Hebrew and Greek texts also include morphology.
      </p>
      <p>
        Lamp omits the machine-aligned Strong’s tags from the World English Bible and American
        Standard Version because many identify neighbouring words. Spanish and French source
        files also include Strong’s tags, but these are omitted because the publisher provides
        no source or licence for them.
      </p>

      <Table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Translation</th>
            <th>Strong’s</th>
            <th>Rights basis</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>BSB</code>
            </td>
            <td>Berean Standard Bible</td>
            <td>Yes</td>
            <td>CC0 1.0</td>
          </tr>
          <tr>
            <td>
              <code>ASV</code>
            </td>
            <td>American Standard Version</td>
            <td>—</td>
            <td>Public domain</td>
          </tr>
          <tr>
            <td>
              <code>WEB</code>
            </td>
            <td>World English Bible</td>
            <td>—</td>
            <td>Public domain; trademark notice</td>
          </tr>
          <tr>
            <td>
              <code>YLT</code>
            </td>
            <td>Young’s Literal Translation</td>
            <td>—</td>
            <td>Public domain</td>
          </tr>
          <tr>
            <td>
              <code>RV1909</code>
            </td>
            <td>Reina-Valera 1909, in Spanish</td>
            <td>—</td>
            <td>Public domain</td>
          </tr>
          <tr>
            <td>
              <code>LSG</code>
            </td>
            <td>Louis Segond 1910, in French</td>
            <td>—</td>
            <td>Public domain</td>
          </tr>
          <tr>
            <td>
              <code>TAHOT</code>
            </td>
            <td>Translators Amalgamated Hebrew Old Testament (Leningrad Codex), from STEPBible</td>
            <td>Yes</td>
            <td>CC BY 4.0</td>
          </tr>
          <tr>
            <td>
              <code>TAGNT</code>
            </td>
            <td>Translators Amalgamated Greek New Testament (Nestlé-Aland), from STEPBible</td>
            <td>Yes</td>
            <td>CC BY 4.0</td>
          </tr>
          <tr>
            <td>
              <code>LXX</code>
            </td>
            <td>Brenton Greek Septuagint</td>
            <td>Yes</td>
            <td>Public domain; tags CC BY 4.0</td>
          </tr>
          <tr>
            <td>
              <code>Brenton</code>
            </td>
            <td>Brenton English Septuagint (1851)</td>
            <td>—</td>
            <td>Public domain</td>
          </tr>
        </tbody>
      </Table>

      <p>
        The two Septuagint texts are the Old Testament only — the books of the Hebrew canon, without
        the deuterocanon — and keep the Septuagint’s own numbering: the Psalms by the Greek count,
        Nehemiah as chapters 11–23 of 2 Esdras (Ezra), and Esther and Daniel with their Greek
        additions.
      </p>
      <p>
        STEPBible has not tagged the Greek Septuagint. Its Strong’s numbers, dictionary forms and
        parses were assigned by Lamp Bible’s own program, from STEPBible’s openly licensed data, and
        have not been checked by hand: expect roughly one word in 30 to have a wrong parse and one in
        200 a wrong dictionary form. Names the New Testament does not use carry the Hebrew Strong’s
        number of the name in the same verse of the Hebrew, and no parse.
      </p>

      <p>
        The Berean Standard Bible is the default. Translations you do not use can be hidden from the
        picker in Settings without uninstalling them. See <Link href="/content-licences">Content
        licences</Link> for sources, versions, notices and links to the governing terms.
      </p>

      <h3 id="king-james-version">The King James Version</h3>
      <p>
        The King James Version, with Strong’s numbers and morphology, is a free download under{' '}
        <strong>Available to Download</strong> in the Library’s Bibles, except in the United
        Kingdom, the Isle of Man, Jersey and Guernsey, where Lamp doesn’t offer it. See{' '}
        <Link href="/content-licences#king-james-version">Content licences</Link> for its notice.
      </p>

      <h2>Lexicons</h2>

      <Table>
        <thead>
          <tr>
            <th>Lexicon</th>
            <th>Language</th>
            <th>Approx. entries</th>
            <th>Rights basis</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Strong’s Hebrew Dictionary</td>
            <td>Hebrew</td>
            <td>8,700</td>
            <td>Public domain</td>
          </tr>
          <tr>
            <td>Strong’s Greek Dictionary</td>
            <td>Greek</td>
            <td>5,500</td>
            <td>Public domain</td>
          </tr>
          <tr>
            <td>Translators Brief Lexicon of Extended Strong’s for Greek (TBESG), from STEPBible</td>
            <td>Greek</td>
            <td>10,800</td>
            <td>CC BY 4.0</td>
          </tr>
          <tr>
            <td>Brown-Driver-Briggs, unabridged</td>
            <td>Hebrew and Aramaic</td>
            <td>11,500</td>
            <td>Public domain</td>
          </tr>
          <tr>
            <td>UBS Dictionary of the Greek New Testament (adapted)</td>
            <td>Greek</td>
            <td>5,500</td>
            <td>CC BY-SA 4.0</td>
          </tr>
        </tbody>
      </Table>

      <p>
        A Strong’s-to-BDB mapping is included so that Hebrew lookups reach the fuller BDB article,
        including where one Strong’s number resolves to several BDB entries. Its pairs come from the
        Open Scriptures Hebrew Bible Project’s Lexical Index, under CC BY 4.0. See{' '}
        <Link href="/docs/lexicons">Lexicons</Link>.
      </p>
      <p>
        STEPBible publishes TBESG under CC BY 4.0, as it does <code>TAHOT</code>, <code>TAGNT</code>{' '}
        and the data the Septuagint’s tags come from. Lamp Bible’s adapted edition of the UBS
        dictionary is available under CC BY-SA 4.0. See{' '}
        <Link href="/content-licences#lexicons">Content licences</Link> for the credits, changes
        and a separate download of the UBS dictionary.
      </p>

      <h2>Bible dictionaries</h2>

      <Table>
        <thead>
          <tr>
            <th>Dictionary</th>
            <th>Contents</th>
            <th>Rights basis</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Open Bible Dictionary (Lamp edition)</td>
            <td>Adapted from the Tyndale Open Bible Dictionary</td>
            <td>CC BY-SA 4.0</td>
          </tr>
          <tr>
            <td>Bible Teaching</td>
            <td>50 articles on what the Bible teaches, and a summary of them, written for Lamp Bible</td>
            <td>CC BY-SA 4.0</td>
          </tr>
          <tr>
            <td>Animals in the Bible</td>
            <td>Adapted from the United Bible Societies’ handbooks</td>
            <td>CC BY-SA 4.0</td>
          </tr>
          <tr>
            <td>Plants and Trees in the Bible</td>
            <td>Adapted from the United Bible Societies’ handbooks</td>
            <td>CC BY-SA 4.0</td>
          </tr>
          <tr>
            <td>Human-made Things in the Bible</td>
            <td>Adapted from the United Bible Societies’ handbooks</td>
            <td>CC BY-SA 4.0</td>
          </tr>
        </tbody>
      </Table>

      <p>
        Some Open Bible Dictionary entries point to Bible Teaching. The three UBS handbooks can also
        be downloaded with their pictures. See{' '}
        <Link href="/content-licences#bible-dictionaries">Content licences</Link> for the credits,
        changes and downloads.
      </p>

      <h2>Cross-references</h2>
      <p>
        The Treasury of Scripture Knowledge, Enhanced v1.2 is distributed under Timothy S.
        Morton&apos;s permission terms. Lamp Bible also adapts the OpenBible.info cross-reference
        dataset under CC BY 4.0. Both appear as commentary series in the reader’s tool panel, and
        each reference is a link into the reader. Full notices are under{' '}
        <Link href="/content-licences">Content licences</Link>.
      </p>

      <h2>Reading plans</h2>

      <Table>
        <thead>
          <tr>
            <th>Plan</th>
            <th>Audience</th>
            <th>New releases</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>The Bible Companion</td>
            <td>Adults — three readings a day, OT once and NT twice a year</td>
            <td>Included — public domain</td>
          </tr>
          <tr>
            <td>Children’s Bible Companion: Junior</td>
            <td>Roughly ages 7–9</td>
            <td>Included — public domain</td>
          </tr>
          <tr>
            <td>Children’s Bible Companion: Intermediate</td>
            <td>Roughly ages 10–12</td>
            <td>Included — public domain</td>
          </tr>
        </tbody>
      </Table>

      <p>
        The Bible Companion quizzes — 27,375 questions across five age groups, from young children
        to adults — are included. See <Link href="/docs/reading-plans">Reading plans</Link>.
      </p>

      <h2>What is not included</h2>
      <p>
        Modern translations — NIV, ESV, NASB, NKJV and the rest — are under copyright and are not
        distributed with the app. The same applies to most commercial commentary series and study
        dictionaries.
      </p>

      <Callout title="You can still add them">
        <p>
          The <Link href="/docs/modules">module system</Link> is open, so you can import or convert
          content you have the rights to use. See{' '}
          <Link href="/content-licences#user-created-modules">Content licences</Link>.
        </p>
      </Callout>
    </DocPage>
  )
}
