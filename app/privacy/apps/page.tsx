import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import { site } from '@/lib/site'
import { EmailLink } from '@/components/EmailLink'
import { OnThisPage, OnThisPageFolded } from '@/components/docs/OnThisPage'

export const metadata: Metadata = {
  title: 'App privacy',
  description: 'Privacy declaration for the Lamp Bible apps.',
}

const sections = [
  { id: 'information-collected-by-lamp-bible', title: 'Information collected by Lamp Bible' },
  { id: 'information-stored-on-your-device', title: 'Information stored on your device' },
  { id: 'optional-sync', title: 'Optional sync' },
  { id: 'presentation-remote', title: 'Presentation remote' },
  { id: 'videos-from-youtube-and-vimeo', title: 'Videos from YouTube and Vimeo' },
  { id: 'the-king-james-version-download', title: 'The King James Version download' },
  { id: 'handbook-picture-downloads', title: 'Handbook picture downloads' },
  { id: 'pictures-and-recordings-from-the-web', title: 'Pictures and recordings from the web' },
  { id: 'links-and-external-bible-apps', title: 'Links and external Bible apps' },
  { id: 'apple-intelligence', title: 'Apple Intelligence' },
  { id: 'the-ai-features-switch', title: 'The AI features switch' },
  { id: 'software-updates-on-mac', title: 'Software updates on Mac' },
  { id: 'ai-chat-on-mac', title: 'AI chat on Mac' },
  { id: 'chats-from-iphone-and-ipad', title: 'Chats from iPhone and iPad' },
  { id: 'children', title: 'Children' },
  { id: 'contact-and-changes', title: 'Contact and changes' },
]

export default function AppPrivacy() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-20 xl:grid xl:grid-cols-[minmax(0,1fr)_12rem] xl:gap-14">
        <div className="min-w-0 max-w-3xl">
        <header className="border-b border-line pb-8">
          <p className="text-sm font-medium text-accent"><Link href="/privacy">Privacy</Link></p>
          <h1 className="mt-3 font-serif text-3xl tracking-tight sm:text-4xl">
            Lamp Bible app privacy
          </h1>
          <p className="mt-3 text-muted">Last updated December 31, 2026.</p>
        </header>

        <section aria-labelledby="at-a-glance" className="mt-8 rounded-2xl border border-line bg-sunken p-6">
          <h2 id="at-a-glance" className="font-serif text-xl tracking-tight">At a glance</h2>
          <ul className="mt-4 space-y-3 text-[0.95rem] leading-relaxed">
            {[
              'No account, advertising, tracking, crash reporting or analytics. Lamp Bible receives nothing about your reading, your library or your notes.',
              'Your library is kept on your device. On a new installation, sync is off until you choose iCloud Drive, your own WebDAV server or, on a Mac, a folder of your own; Lamp Bible runs none of them. An iPhone or iPad updated from an early version may already be using iCloud Drive.',
              'AI features are optional and off by default. They run on your device or through an AI provider you sign in to yourself; nothing goes to Lamp Bible.',
              'On a Mac, update checks fetch a small feed from lampbible.com, and the app asks before checking automatically.',
              'The King James Version is downloaded from lampbible.com, and handbook pictures from GitHub, only when you ask for them.',
              'If a book links to pictures on the web, Lamp can fetch them from that site. On a Mac, it can also fetch recordings, and pictures and recordings linked in your notes and writing.',
            ].map((point) => (
              <li key={point} className="flex gap-3">
                <svg viewBox="0 0 16 16" className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true">
                  <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>{point}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-muted">
            Questions or a privacy request?{' '}
            <EmailLink subject="Privacy" className="font-medium text-accent underline-offset-4 hover:underline">
              Email us
            </EmailLink>
            .
          </p>
        </section>

        <div className="mt-8 xl:hidden">
          <OnThisPageFolded items={sections} />
        </div>

        <div className="doc mt-12">
          <h2 id="information-collected-by-lamp-bible">Information collected by Lamp Bible</h2>
          <p>
            The apps have no Lamp Bible account, advertising, tracking SDK, crash-reporting SDK or
            product analytics. Lamp Bible does not receive your reading activity, library, notes,
            searches, identifiers, contacts, photos, recordings or credentials, or your location,
            apart from the country the website checks before sending the{' '}
            <a href="#the-king-james-version-download">King James Version download</a>.
          </p>

          <h2 id="information-stored-on-your-device">Information stored on your device</h2>
          <p>
            The apps store modules, reading progress, notes, writing, highlights and settings
            locally, with your reading history, your place and your recent searches. On a Mac they
            also keep your AI chats and messages waiting to be sent, and on iPhone and iPad the
            reading-plan widget has its own copy of your plans. The apps access photos, the camera
            and recordings when you add media; the camera also scans pairing codes from your Mac.
            WebDAV passwords, and the keys that pair an iPhone or iPad with your Mac, are stored in
            the device’s Keychain. SWORD unlock keys are used once and not stored.
          </p>
          <p>
            You can delete individual content in the app. Deleting the app from an iPhone or iPad
            removes its library and settings, but a password and pairings can stay in the Keychain.
            Deleting it from a Mac leaves your library, settings, password and pairings on the Mac.
            Copies in iCloud, on your server or in a backup stay where they are.
          </p>
          <p>
            You can remove <Link href="/docs/sync#removing-server-details">server details</Link> and{' '}
            <Link href="/docs/ai#forgetting-a-pairing">pairings</Link> in the app: on a Mac with{' '}
            <strong>Forget Sync Details</strong> and{' '}
            <strong>Forget</strong> beside a device, and on iPhone or iPad in the sync settings and with{' '}
            <strong>Forget This Mac</strong>. Some details, such as a server’s address or username or the
            other device’s name, can remain afterwards.
          </p>

          <h2 id="optional-sync">Optional sync</h2>
          <p>
            On a new installation, sync is off until you choose a method. An iPhone or iPad updated
            from an early version of Lamp Bible may already be using iCloud Drive, even if you never
            chose it. Settings → Sync shows the method in use, and you can change it there.
          </p>
          <p>
            With iCloud Drive, modules you import, your own content and your settings are stored in
            the Lamp Bible folder in your own iCloud Drive and are processed by Apple under your Apple
            account. With WebDAV, the app connects directly to the server address you provide and
            transfers the same data using the credentials you enter. On a Mac, you can choose another
            folder instead. Lamp Bible does not operate or proxy any of these and cannot read what is
            stored there. Your chosen provider&apos;s privacy policy and retention practices apply.
          </p>
          <p>
            Sync includes notes and writing with their media, companion workspace documents and review
            marks, highlights, reading progress, places and bookmarks in books, settings, slide decks,
            Mac writing workspaces and their agent conversations, and imported modules (including
            imported Bibles). Lamp Bible does not encrypt these files; protection depends on your
            storage provider.
          </p>
          <p>
            The server address, username and password you enter are kept on that device, and can be saved
            even if you only test a connection. Turning sync off, or choosing Local Only, stops future syncing
            but keeps them until you{' '}
            <Link href="/docs/sync#removing-server-details">remove them</Link>. Copies already
            synced stay in iCloud Drive, on your server or in your folder. Your device’s own backups
            can also include your library, whichever method you use.
          </p>

          <h2 id="presentation-remote">Presentation remote</h2>
          <p>
            An iPhone or iPad can control a Mac presentation. The remote requests local-network
            permission and discovers Macs through Bonjour or nearby peer-to-peer discovery, without
            using the internet. Pairing uses a code displayed on the Mac; a key derived from that
            code encrypts the connection.
          </p>
          <p>
            The Mac sends deck titles, current and next slides, and speaker notes. The remote sends
            commands and its device name. No data is sent to Lamp Bible. From when you present
            or open <strong>Remote</strong> in Slide Studio, the Mac advertises “Lamp Bible on” followed by
            its computer name on the local network. The name stays visible there until you quit Lamp. The Mac
            sends slides and notes to a paired remote only while you are presenting. A connected
            remote can go on showing the last ones it received until it disconnects.
          </p>

          <h2 id="videos-from-youtube-and-vimeo">Videos from YouTube and Vimeo</h2>
          <p>
            A slide can play a clip from YouTube or Vimeo. When you add one in Slide Studio on the
            Mac, Lamp asks that site for the video’s title and still picture (YouTube’s oEmbed
            service and i.ytimg.com, or Vimeo’s). While a deck is presented, on the Mac or on iPhone
            and iPad, the clip plays in the site’s own player, from youtube-nocookie.com or
            player.vimeo.com. Those requests reveal your IP address and the video to the site, under
            its privacy policy. Nothing is sent to these sites for a deck without such a clip.
          </p>

          <h2 id="the-king-james-version-download">The King James Version download</h2>
          <p>
            The King James Version is a download you start yourself, from Bibles. The app then
            requests the file from lampbible.com, revealing your IP address, the app&apos;s name and
            build number and your system version, but no library or usage data, and it keeps no cookies from the request.
            Lamp doesn&apos;t offer the KJV in the United Kingdom, the Isle of Man, Jersey or Guernsey,
            so the website uses the country Vercel derives from your IP address to decide whether to
            send it. Lamp Bible doesn&apos;t record that country. On iPhone and iPad, the app also
            checks your App Store country or region, on the device, before offering the download.
            Vercel processes these requests as described in the{' '}
            <Link href="/privacy/website">website privacy declaration</Link>.
          </p>

          <h2 id="handbook-picture-downloads">Handbook picture downloads</h2>
          <p>
            The pictures for the three United Bible Societies handbooks are downloads you start
            yourself, with <strong>Download Pictures</strong>. The app then requests the file from
            GitHub, revealing your IP address, the app&apos;s name and build number and your system
            version, but no library or usage data, and it keeps no cookies from the request. GitHub
            processes these requests under its own privacy statement.
          </p>

          <h2 id="pictures-and-recordings-from-the-web">Pictures and recordings from the web</h2>
          <p>
            A book can link to pictures by web address. Lamp fetches them from that address when it
            shows them, which for a cover can be before you open the book. On a Mac, Lamp can also
            fetch recordings a book links to, and pictures and recordings linked from a note or from
            a writing you present. The site receives your IP address and the address requested, which
            comes from the book, note or writing itself. Its privacy policy applies.
          </p>

          <h2 id="links-and-external-bible-apps">Links and external Bible apps</h2>
          <p>
            If you ask Lamp Bible to open a passage in another Bible app or website, the passage
            reference is handed to that service. Its privacy policy applies from that point. Lamp
            Bible does not receive information back about what you do there.
          </p>

          <h2 id="apple-intelligence">Apple Intelligence</h2>
          <p>
            Where Apple Intelligence is available, a new reading plan can start from a description
            you type, such as “the Gospels in a month”. Apple&apos;s on-device model reads the
            description to fill in the plan&apos;s form, which you check before anything is added.
            The description is not sent to Lamp Bible. This is offered only while Show AI Features
            is on in Settings.
          </p>

          <h2 id="the-ai-features-switch">The AI features switch</h2>
          <p>
            <strong>Show AI Features</strong>{' '}controls plan generation, system Writing Tools in Lamp,
            review marks on an assistant’s changes, and Reader Chat and writing agents: on the Mac
            itself, and from an iPhone or iPad paired with it. On the Mac it also controls other apps’
            access to Lamp tools. Find it
            in Settings → AI Features on iPhone and iPad, or Settings → AI &amp; Agents on Mac.
            It is off by default, except in libraries already using AI. The setting syncs across
            devices. Turning it off retains chats and drafts.
          </p>

          <h2 id="software-updates-on-mac">Software updates on Mac</h2>
          <p>
            The Mac app is distributed outside the App Store and uses the open-source Sparkle
            framework for updates. It asks before checking automatically; you can change this or
            check manually in Settings → Updates. Checks request a feed from lampbible.com, revealing
            your IP address, app name, app version and Sparkle version, but no library or usage data.
            Vercel processes these requests as described in the{' '}
            <Link href="/privacy/website">website privacy declaration</Link>. Update disk images are
            downloaded from GitHub under GitHub&apos;s privacy statement.
          </p>

          <h2 id="ai-chat-on-mac">AI chat on Mac</h2>
          <p>
            Mac AI features use a provider’s command-line tool that you install and sign in to:
            OpenAI Codex, Claude Code, OpenCode or Google Antigravity. Lamp starts the tool but does
            not read or store provider credentials. Messages and module content retrieved by the agent
            go to that provider under its terms and privacy policy. The tool may also search the web
            or open web pages as it works. Lamp Bible does not operate or proxy the service and does
            not receive conversations.
          </p>
          <p>
            With AI features on, Lamp runs the tools you have installed to check whether they are
            signed in, their version, the models they offer and, for some, how much of your plan you
            have used. This can happen when you open Settings or a chat, or use a chat from a paired
            iPhone or iPad. A tool may contact its provider to answer; Lamp adds nothing you have
            written or read to these checks. For Antigravity, Lamp also reads the tool’s settings file on your
            Mac, and won’t use it for Reader Chat if it finds a setting there that lets the tool make
            changes without asking.
          </p>
          <p>
            Settings → AI &amp; Agents can check whether a newer version of a provider’s CLI is
            available by querying its public package source: the npm registry, GitHub’s release list
            for Codex, or Homebrew’s formula list. This runs when those settings open,
            usually no more than once every six hours, or when you ask. Requests carry no cookies and send
            only “LampBible” as the user agent. Updating runs the tool’s own update command, or Homebrew’s.
          </p>
          <p>
            Reader Chat messages include the current chapter, translation, selected verse and selected
            text. Writing agents receive the active file and selected text. Both use the modules
            allowed by <strong>Module Access</strong>. Lamp shares your personal notes, highlights and
            other documents only if you enable this in Settings → AI &amp; Agents. When enabled,
            Reader Chat also sends notes and highlights for the current chapter, and agents can read
            your other Reader Chat and writing chats. A writing agent always has access to its document and workspace
            files, and sees which of its changes you have not yet reviewed, regardless of that
            setting. If you turn on{' '}
            <Link href="/docs/ai#full-access">Full Access</Link> for a writing chat, its agent can
            open any file your Mac account can, including all your notes and writing, whatever these
            settings say.
          </p>
          <p>
            A writing workspace’s companion documents and review marks sync with your library. Sources,
            chats, revision history and custom skills sync between Macs only while{' '}
            <strong>Sync writing workspaces from this Mac</strong> is on (off by default for a new
            library). Reader Chat conversations do not sync. Starting a document from Reader Chat
            copies the conversation into that document’s workspace, which can sync.
          </p>
          <p>
            If you connect another AI app, content it reads through Lamp’s tools—including your chats
            when personal content is allowed—goes to its provider under that app’s and provider’s
            terms. The same module and personal-content settings apply. Editing documents, adding
            plans and creating documents each require separate permissions, all off by default.
          </p>

          <h2 id="chats-from-iphone-and-ipad">Chats from iPhone and iPad</h2>
          <p>
            With <strong>Allow chats from paired devices</strong>{' '}on in the Mac’s Settings → AI &amp;
            Agents, a paired iPhone or iPad can read and continue the Mac’s chats and ask its writing
            assistant about a document. Chats still run on the Mac, which sends messages to your AI
            provider as described above.
          </p>
          <p>
            Your iPhone or iPad finds the Mac via Bonjour or peer-to-peer local discovery (using
            local-network permission), or connects to the Tailscale address shown on the Mac. If you
            use Tailscale, Tailscale’s terms apply to the traffic it carries. The Mac reads its
            tailnet addresses from its own network interfaces and does not contact Tailscale. Pairing
            uses a one-time code shown on the Mac (scanned or typed), which can also carry those
            addresses; each connection is encrypted with keys unique to the pairing.
          </p>
          <p>
            The iPhone or iPad keeps the Mac’s name, address and pairing key, and the Mac keeps each
            paired device’s name and key. Lamp doesn’t sync the keys. You can{' '}
            <Link href="/docs/ai#forgetting-a-pairing">forget a pairing</Link> on either device.
          </p>
          <p>
            The phone sends its device name, your message, your choice of provider, model and effort
            level, and the passage and translation you are reading or, for a writing, which writing
            it is and any text you selected. The Mac sends back chat titles and messages, the
            providers and models you can use, and requests for approval, which can show the command
            waiting to run; the phone returns your answer. While the setting is on, the Mac
            advertises “Lamp Bible on” followed by its computer name on the local network and listens
            on port 47381 (or another system port if that one is in use). Nothing is sent to Lamp
            Bible.
          </p>

          <h3 id="chat-notifications">Chat notifications</h3>
          <p>
            With <strong>Notify when a chat finishes a turn</strong> on, a finished reply triggers a
            notification on the device, including its opening words unless{' '}
            <strong>Show the start of the reply</strong> is off. On the Mac, notifications are
            delivered locally.
          </p>
          <p>
            To reach an iPhone or iPad where Lamp is closed, a Mac signed in to iCloud saves a short
            record in your private iCloud database when a turn started from that device ends or waits
            for approval. It does this only while <strong>Notify when a chat finishes a turn</strong> is
            on in Lamp on that device; turning notifications off in iOS Settings alone doesn’t stop it.
            If you turn the switch off while the device is offline, this takes effect once it reaches
            iCloud.
          </p>
          <p>
            The record identifies the chat and the device, and says how the turn ended. For a writing,
            it includes the title. If <strong>Show the start of the reply</strong> is on in the Mac’s
            settings, it also includes the reply’s opening words, any error message and a Reader
            Chat’s title, which can be the start of your own question.
          </p>
          <p>
            Lamp on the Mac deletes a finished turn’s record about a day later, and a waiting one when
            the wait ends. It deletes a device’s records when you forget that device, and all of them
            when you turn off AI or <strong>Allow chats from paired devices</strong>. If the Mac is
            offline or Lamp is closed, Lamp tries again later, and each time it opens. Some records
            from earlier versions may remain.
          </p>
          <p>
            An iPhone or iPad with notifications on also saves a request there, asking Apple to alert
            it. Apple stores all of this under iCloud’s terms, and Lamp Bible cannot read it. An
            alert can appear on your other devices signed in to the same Apple account.
          </p>

          <h2 id="children">Children</h2>
          <p>
            Lamp Bible does not knowingly collect personal information from children. The apps do
            not contain advertising, accounts or behavioural analytics.
          </p>

          <h2 id="contact-and-changes">Contact and changes</h2>
          <p>
            Questions or privacy requests can be sent to <EmailLink subject="Privacy" />. If this
            declaration changes, the updated version and date will be published here. Material
            changes will also be communicated through the app or its App Store listing where
            appropriate.
          </p>
        </div>
        </div>

        <aside className="hidden xl:block">
          <div className="sticky top-24">
            <OnThisPage items={sections} />
          </div>
        </aside>
      </main>
      <SiteFooter />
    </>
  )
}
