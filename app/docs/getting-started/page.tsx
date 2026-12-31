import type { Metadata } from 'next'
import Link from 'next/link'
import { DocPage, Callout, Table } from '@/components/docs/DocPage'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Get started on iPhone & iPad',
  description:
    'Install Lamp Bible on iPhone or iPad, choose a translation, and find your way around the home screen, the reader, search, books, writing and settings.',
}

export default function Page() {
  return (
    <DocPage
      href="/docs/getting-started"
      title="Get started on iPhone & iPad"
      intro="Install Lamp Bible, choose a translation and learn the main controls."
    >
      <h2>Install</h2>
      <p>
        Download Lamp Bible free from the{' '}
        <a href={site.appStoreUrl} target="_blank" rel="noopener noreferrer">App Store</a>{' '}
        for iPhone and iPad. No account or purchase is required. The first launch takes a few
        seconds to prepare the included library, which then works offline.
      </p>

      <Callout title="Included content">
        <p>
          Ten translations, five lexicons, five Bible dictionaries, two cross-reference sets, three
          public-domain reading plans and a quiz module are included in the install, and the King
          James Version is a free download where Lamp offers it. See{' '}
          <Link href="/docs/included-content">Bundled content</Link> for the full list and rights
          status.
        </p>
      </Callout>

      <h2>The home screen</h2>
      <p>
        The home screen, Today, shows today’s readings from your followed plans. Use the date at the
        top to change days, and the bar along the bottom to move around the app.
      </p>

      <Table>
        <thead>
          <tr>
            <th>Tab</th>
            <th>What it is for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Today</td>
            <td>
              The day’s readings from your plans. See{' '}
              <Link href="/docs/reading-plans">Reading plans</Link>.
            </td>
          </tr>
          <tr>
            <td>Read</td>
            <td>
              The reader itself — passage text, highlighting, the tool panel and word lookups. See{' '}
              <Link href="/docs/reader">The reader</Link>.
            </td>
          </tr>
          <tr>
            <td>Library</td>
            <td>
              Everything installed and everything you make: Bibles, books, dictionaries and
              lexicons, commentaries, reading plans and quizzes; your{' '}
              <Link href="/docs/writing">writing</Link>, slide{' '}
              <Link href="/docs/presenting">decks</Link>, notes and highlights, and (with AI features
              on) chats; and the module manager. See <Link href="/docs/books">Books</Link>.
            </td>
          </tr>
          <tr>
            <td>Search</td>
            <td>
              One search box across every installed module. See <Link href="/docs/search">Search</Link>.
            </td>
          </tr>
          <tr>
            <td>Settings</td>
            <td>
              Sync, the module manager, translation, lexicon and commentary preferences, reading
              rate, read aloud and reminders.
            </td>
          </tr>
        </tbody>
      </Table>
      <p>
        For Mac setup, see <Link href="/docs/mac">Get started on Mac</Link>. Connect both apps to the same sync location to share a library.
      </p>

      <h2>Choose your translation</h2>
      <p>
        The reader opens on the Berean Standard Bible (BSB) by default. To switch, tap the title at the top of the reader and use the translation menu
        above the list of books; to change the default, go to Settings → Translations &amp;
        Lexicons.
      </p>
      <p>
        The Berean Standard Bible carries Strong’s numbers on individual words, as do{' '}
        <code>TAHOT</code> and <code>TAGNT</code>, the Hebrew and Greek texts, <code>LXX</code>, the
        Greek Septuagint, and the{' '}
        <Link href="/docs/included-content#king-james-version">King James Version</Link>, a free
        download where Lamp offers it. In those translations you can tap a word to open its lexicon
        entry. Other translations have no word-level lookups.
      </p>
      <p>
        If you never use some of the bundled translations, hide them in the same settings screen
        rather than deleting anything. Hidden translations disappear from the picker but stay
        installed. If you own another Bible as a file, you can{' '}
        <Link href="/docs/modules/import-bible">import it</Link>.
      </p>

      <h2>Set your reading pace</h2>
      <p>
        Reading plans estimate how long today’s portion will take. That estimate comes from a
        words-per-minute figure in Settings, which defaults to 183 wpm — roughly the average adult
        rate for reading aloud. A preset sets the silent-reading average instead, or you can set the
        number yourself. The same figure sets the pace of read aloud.
      </p>

      <h2>Choose storage and sync</h2>
      <p>
        Choose Local Only, iCloud Drive or WebDAV in Settings. You can switch later and move
        your library to the new location. See <Link href="/docs/sync">Sync &amp; backup</Link>.
      </p>

      <Callout tone="warn" title="Back up local-only data">
        <p>
          With sync set to Local Only, Lamp doesn’t sync your library. The device’s own backup, if you have one turned on, can include it; without a copy somewhere,
          losing the device loses your work. If you stay local, export your notes and writing as
          Markdown from time to time to keep their text.{' '}
          <Link href="/docs/import-export#media">Most exports leave out images and audio</Link>.
        </p>
      </Callout>

      <h2>A first pass through the app</h2>
      <ol>
        <li>
          On the home screen, tap <strong>Reading Plan</strong> — or <strong>Manage</strong>, once
          you follow one — and <strong>Follow</strong> a plan.
        </li>
        <li>
          Tap <strong>Start Reading</strong>, or open <strong>Read</strong> and tap the title to
          choose a book and chapter.
        </li>
        <li>
          Tap a word with a Strong’s number to see the lexicon entry, then swipe to the same word in
          the other lexicons.
        </li>
        <li>
          Select a phrase and choose <strong>Highlight</strong>, then a style and colour.
          Long-press a colour and choose <strong>Name This Mark…</strong> to name it by topic.
        </li>
        <li>
          Choose <strong>Show Tools</strong> from the reader’s menu, switch the panel to{' '}
          <strong>My Notes</strong>, and tap <strong>+</strong> and choose <strong>Note on
          Verse</strong> to write about the verse you are looking at.
        </li>
        <li>
          On iOS or iPadOS 26.2 or later, add the <strong>Today’s Readings</strong> widget to your
          Home Screen so today’s portion is one tap away.
        </li>
      </ol>
    </DocPage>
  )
}
