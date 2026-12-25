import type { Metadata } from 'next'
import Link from 'next/link'
import { Platform } from '@/components/docs/Platform'
import { DocPage, Callout, Table } from '@/components/docs/DocPage'

export const metadata: Metadata = {
  title: 'Sync & backup',
  description:
    'Local-only storage, iCloud Drive, or your own WebDAV server — what syncs, how conflicts and deletions are handled, and moving a library from an earlier version.',
}

export default function Page() {
  return (
    <DocPage
      href="/docs/sync"
      title="Sync & backup"
      intro="Keep your library on one device or sync it across devices using iCloud Drive or WebDAV."
    >
      <h2>The three options</h2>

      <Table>
        <thead>
          <tr>
            <th>Sync Method</th>
            <th>What it does</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Local Only</td>
            <td>
              The default. Nothing leaves your device and no cloud storage is used.
            </td>
          </tr>
          <tr>
            <td>iCloud Drive</td>
            <td>
              Stores your library in a Lamp Bible folder in your own iCloud Drive, visible in the
              Files app.
            </td>
          </tr>
          <tr>
            <td>WebDAV</td>
            <td>
              Stores your library on a server you run or rent—Nextcloud, ownCloud, Synology or
              another WebDAV-compatible server.
            </td>
          </tr>
        </tbody>
      </Table>

      <p>
        Choose a method in Settings → <strong>Sync</strong>. Lamp Bible connects directly to your
        chosen storage provider; there is no Lamp Bible sync server or account.
      </p>

      <h2>What syncs</h2>
      <ul>
        <li>
          Your <Link href="/docs/notes">notes</Link> and their images, your{' '}
          <Link href="/docs/writing">writing</Link> with images and audio, and every{' '}
          <Link href="/docs/highlights">highlight set</Link> with its themes.
        </li>
        <li>Reading plan progress and followed plans.</li>
        <li>
          Preferences: default translation and text size, hidden translations and lexicons, lexicon
          order, word hints, highlight palette, reading rate, daily reminder, group reader count,
          quiz age group, writing text size, default commentary, AI features toggle and assistant
          review marks.
        </li>
        <li>
          Modules you imported yourself—translations, dictionaries, commentaries, books, plans and
          quizzes (including <Link href="/docs/modules/import-bible">imported Bibles</Link>)—plus
          reading plans you <Link href="/docs/reading-plans#making-a-plan">created</Link>. Book,
          commentary and dictionary pictures sync with their module and download when a device
          installs it.
        </li>
        <li>Slide decks made on a Mac, synced to iPhone and iPad for viewing.</li>
        <li>
          Companion documents in each writing workspace (such as outlines or research notes), which
          you can read and edit on iPhone and iPad. Sources, agent chats, revision history and custom
          skills sync between Macs when{' '}
          <strong>Sync writing workspaces from this Mac</strong> is enabled (off by default for a
          new library). Build folders inside sources such as <code>node_modules</code>,{' '}
          <code>.venv</code> and <code>.git</code> are excluded.
        </li>
        <li>
          Review marks on assistant edits to your writing, including which ones you have cleared.
        </li>
      </ul>

      <p>These items stay local to each device:</p>
      <ul>
        <li>Bundled modules (already included with every install).</li>
        <li>Your WebDAV password and chosen sync method.</li>
        <li>
          Search and navigation history, reading position in each book, active highlight set and
          style, read-aloud voice and Greek pronunciation mode, tool panel position, word-analysis
          card customisation and <strong>Cross-Reference Markers</strong>. Reader and tool-panel
          typeface and line spacing stay per-device on iPhone and iPad, and sync between Macs.
        </li>
        <li>
          On iPhone and iPad: <strong>Download Large Presentation Files</strong> and per-deck{' '}
          <strong>Download Videos</strong> settings.
        </li>
        <li>
          On Mac: <strong>Put sources back on the server</strong>.
        </li>
      </ul>

      <h2>How it runs</h2>
      <p>
        Sync runs when you open or return to the app, a few seconds after you stop editing, and
        when you leave if changes are pending. While open, Lamp Bible checks every 30 seconds for
        changes from other devices. Use <strong>Sync Now</strong> to sync manually and view any
        errors. On iPhone and iPad, pull down in Writing, Books, Module Manager or Decks to
        sync immediately.
      </p>
      <p>
        Files transfer independently, so one failed upload does not block the rest. On iPhone and
        iPad, the Notes panel’s More menu says whether its notes are synced, syncing, waiting,
        unavailable or saved on the device only, and More itself is marked when a sync failed, sync
        is unavailable or a conflict waits. The writing editor shows the same with an icon beside
        More while you edit.
      </p>

      <h3>What is in the folder</h3>
      <p>
        You can browse your library folder in Files or on your server. Content is stored as
        compressed <code>.lamp</code> <Link href="/docs/modules">modules</Link> alongside settings
        and media:
      </p>
      <pre>
        <code>{`Lamp Bible/
├── lamp-bible.lampsync      settings, progress, and the list of library files
├── Notes/notes.lamp         My Notes
├── Writing/                 your writing collections
├── WritingMedia/            their images and audio
├── WritingReview/           review marks on an assistant’s changes
├── NoteMedia/               pictures in notes, by notes module
├── Highlights/              one file per highlight set
├── Translations/            modules you imported, by type
├── Dictionaries/
├── DictionaryMedia/         pictures in the dictionaries you imported
├── Commentaries/
├── CommentaryMedia/         pictures in the commentaries you imported
├── Books/
├── BookMedia/               images in the books you imported
├── Plans/
├── Quizzes/
└── Workspaces/              slide decks, and each writing’s Mac workspace and documents`}</code>
      </pre>
      <Callout tone="warn" title="Leave the folder to the app">
        <p>
          Synced files are compressed (not encrypted), and Lamp Bible tracks the folder contents in
          its manifest. Always install modules through the app and avoid editing files in this
          folder by hand.
        </p>
      </Callout>

      <h2>Setting up WebDAV</h2>
      <p>
        Enter your server URL (pointing to an existing folder), username and password. Click{' '}
        <strong>Test Connection</strong> before switching; afterwards, Settings shows your
        connection status. Passwords stay in your device’s Keychain and never sync.
      </p>
      <p>
        The server must support standard WebDAV methods—<code>PROPFIND</code>, <code>GET</code>,{' '}
        <code>HEAD</code>, <code>PUT</code>, <code>DELETE</code> and <code>MKCOL</code>—plus
        conditional writes and Basic authentication. Nextcloud, ownCloud and Synology all work. For
        Synology servers, Lamp automatically waits for newly uploaded files to appear before
        retrying.
      </p>

      <Callout title="Use HTTPS">
        <p>
          Your credentials and library travel over the connection you configure, and stored files
          are unencrypted. Always use an HTTPS URL on a server you trust.
        </p>
      </Callout>

      <Platform only="ios">
        <h2>Switching method</h2>
        <p>When you change sync methods, Lamp asks what to do with your local library:</p>
        <ul>
          <li>
            <strong>Migrate</strong> — keeps your local notes, writing, highlights, media and
            settings, and merges them into the new location on the first sync without removing files
            already on the server. Previously imported third-party modules stay installed on this
            device, so re-import them if other devices need them. Migrating to Local Only keeps your
            library on the device.
          </li>
          <li>
            <strong>Switch Only</strong> — starts fresh. After a second confirmation,{' '}
            <strong>Wipe &amp; Switch</strong> deletes your local notes, writing and highlights,
            then switches to the new method.
          </li>
        </ul>

        <Callout tone="warn" title="Local data will be deleted">
          <p>
            Wipe &amp; Switch permanently deletes local data (even when switching to Local Only).
            Export anything important before confirming.
          </p>
        </Callout>
      </Platform>

      <h2>Conflicts</h2>
      <p>
        Notes and documents merge entry by entry, so editing different items on different devices
        never conflicts. When the same item is edited on two devices, the newer timestamp wins.
      </p>
      <p>
        If an entry has conflicting text with the same modification time, Lamp keeps the local
        version and sets the other aside. Tap <strong>Resolve</strong> in the Notes panel, Writing
        list or Settings → Sync (the Writing list opens conflicts automatically).
      </p>
      <p>
        You can keep either version, keep both, or resolve all conflicts at once. Keeping both
        merges note versions into one note, or creates a second document labelled “[From other
        device]”. A writing collection waits to upload until its conflicts are resolved.
      </p>
      <p>
        Workspace companion files sync individually; if two devices edit the same file, the server
        copy keeps its name and local edits are saved beside it as{' '}
        <code>name (edits from device, date).md</code>. If a document changes elsewhere while you
        are actively typing in it, Lamp preserves your edits in a separate copy named “
        <em>title</em> (your edits)”.
      </p>
      <p>
        Highlight sets merge highlight by highlight (adding missing highlights and honouring
        recorded deletions), with the latest change winning for set and theme names. Settings,
        reading completions and followed plans also merge individually, with the latest change
        winning—including unmarking a reading or unfollowing a plan.
      </p>

      <h2>Deletions</h2>
      <p>
        Deleting notes, documents, highlights, themes, imported modules, custom plans or workspace
        files syncs across devices (deleting a document also removes its companion files and review
        marks). An item edited elsewhere after deletion is preserved. If a module file disappears
        from the server without a deletion record, Module Manager flags it as{' '}
        <strong>Not in Your Library</strong> and lets you choose whether to delete it. Deletion
        records are kept for 180 days; a device offline longer than that may restore deleted files
        when it reconnects.
      </p>

      <h2>Upgrading from an earlier version</h2>
      <p>
        The current version moves writing collections into <code>Writing/</code> and{' '}
        <code>WritingMedia/</code>. The first updated device migrates the sync folder automatically
        and leaves the old folders in place. Older versions pause syncing until updated, then upload
        any pending edits.
      </p>
      <p>
        Version 1.2 introduced a new library layout that earlier versions cannot read. Update Lamp
        Bible on <strong>every</strong> synced device before migrating:
      </p>
      <ul>
        <li>
          <strong>iPhone- or iPad-only libraries</strong> — the app prompts{' '}
          <em>Move to the new sync?</em> Tap <strong>Move</strong> once your other devices are
          updated. Until then, syncing pauses and Settings → Sync shows a{' '}
          <strong>Move Library</strong> button. A Mac connecting to that folder offers{' '}
          <strong>Join Library</strong> instead, merging the Mac’s library in and publishing its
          contents (check the sync address first, as joining cannot be undone).
        </li>
        <li>
          <strong>Libraries synced with a Mac</strong> — open Settings → Sync on the Mac and click{' '}
          <strong>Move Library</strong>. Your iPhone and iPad resume syncing once the move finishes.
          The previous sync manifest is backed up alongside the new one as{' '}
          <code>lamp-bible-before-move-&lt;digest&gt;.lampsync</code>. Nothing is deleted, though
          content present only in the old server copy is not automatically copied over.
        </li>
        <li>
          <strong>Empty sync folders</strong> are initialised automatically.
        </li>
        <li>
          <strong>Outdated devices</strong> are detected automatically; Settings prompts you to
          update them before they can sync again.
        </li>
      </ul>

      <Platform only="mac">
        <h2>On the Mac</h2>
        <p>
          In Settings → Sync, select <strong>iCloud Drive or Folder</strong> and choose the same
          Lamp Bible folder used by your iPhone or iPad, or choose <strong>WebDAV</strong> with the
          same server address. The Mac syncs on launch, shortly after edits and every 30 seconds
          while open. Click <strong>Sync Now</strong> to trigger a sync manually. Conflicting notes
          or documents appear under <strong>Needs Your Decision</strong> so you can compare versions
          and pick one.
        </p>
        <p>
          Setting sync to <strong>Off</strong> pauses syncing while keeping your folder, server
          address, username and password ready to reconnect. <strong>Forget Sync Details…</strong>{' '}
          clears those details and turns sync off. Neither deletes files on your Mac or server.
        </p>
        <p>
          The Mac syncs slide decks (with their images), workspace companion documents and review
          marks to iPhone and iPad. With <strong>Sync writing workspaces from this Mac</strong>{' '}
          enabled, it also syncs context sources, agent chats, revision history and custom skills
          between Macs. Provider sign-ins, generated agent config, reader tabs, history and Reader
          Chat conversations stay on each Mac.
        </p>

        <h3>Offloading workspace sources</h3>
        <p>
          When syncing workspaces over WebDAV, click <strong>Offload</strong> beside any file in a
          document’s <strong>Context</strong> list to free local disk space after the next sync
          while keeping the server copy. The status changes to{' '}
          <strong>Going after next sync</strong> (click <strong>Keep Here</strong> to cancel),
          then <strong>On the server</strong> (click <strong>Download</strong> to fetch it back).
        </p>
        <p>
          In Settings → Sync, <strong>Put sources back on the server</strong> automatically offloads
          sources for inactive documents after one, three or six months, or one year (default:{' '}
          <strong>Never</strong>). This setting is per-Mac and skips any document currently open in
          a window. While sources are offloaded, Settings → Sync shows a count with{' '}
          <strong>Download All</strong>, and requires downloading them before switching servers.{' '}
          <strong>Remove</strong> deletes a source from every device and the server (offloaded files
          must be downloaded first).
        </p>
      </Platform>

      <h2>Backup strategy</h2>
      <p>Sync propagates deletions as well as edits. Keep separate backups:</p>
      <ul>
        <li>Use iCloud Drive or WebDAV to keep a copy on another device or server.</li>
        <li>
          Back up the sync folder itself—iCloud Drive and most WebDAV servers support version
          history or scheduled snapshots.
        </li>
        <li>
          Periodically export notes and writing to Markdown so they remain readable in any text
          editor.
        </li>
      </ul>
      <p>
        See <Link href="/docs/import-export">Import &amp; export</Link> for the export formats.
      </p>
    </DocPage>
  )
}
