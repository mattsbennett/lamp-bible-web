import type { Metadata } from 'next'
import Link from 'next/link'
import { Platform } from '@/components/docs/Platform'
import { DocPage, Callout, Figure, Table } from '@/components/docs/DocPage'
import { PhoneChatArt, SettingsSkillsArt } from '@/components/home/art'

export const metadata: Metadata = {
  title: 'AI features',
  description:
    'Set up optional AI features: reading plans, Reader Chat, writing agents and access from other AI apps.',
}

export default function Page() {
  return (
    <DocPage
      href="/docs/ai"
      title="AI features"
      intro="Use your own AI account to discuss passages or edit writing. Library lookups are read-only."
    >
      <p>
        AI features are optional. Apple Intelligence can create a{' '}
        <Link href="/docs/reading-plans">reading plan</Link> from a description on iPhone, iPad
        and Mac, using the on-device model. System Writing Tools are also available in the editor.
        On the Mac, Reader Chat and writing agents use your provider’s command-line tool with
        read-only access to your library, and an iPhone or iPad paired with the Mac can read,
        continue and start its chats. Lamp Bible does not run an AI service.
      </p>

      <h2 id="turning-on">Turning it on</h2>
      <p>
        Turn on <strong>Show AI Features</strong>{' '}in Settings → AI &amp; Agents on the Mac.
        AI is off by default, except for libraries already using it. Turning it off hides Reader
        Chat, writing agents and plan generation, disables system Writing Tools in Lamp, and
        revokes other apps’ access to Lamp. Your chats and drafts are retained.
      </p>
      <p>
        The switch is shared with your iPhone and iPad, where it is Settings →{' '}
        <strong>AI Features</strong> and covers making a{' '}
        <Link href="/docs/reading-plans">reading plan</Link> from a description, the system’s
        Writing Tools in Lamp’s text, <a href="#paired-devices">chats with your Mac</a> and their{' '}
        <a href="#notifications">notifications</a>, and review marks on the assistant’s changes.
      </p>

      <Platform only="ios">
        <h2>On iPhone and iPad</h2>
        <p>
          On iOS 26 with Apple Intelligence, enable <strong>Show AI Features</strong> in Settings
          → AI Features to use <strong>Make from Description</strong> for{' '}
          <Link href="/docs/reading-plans">reading plans</Link> and system Writing Tools in the editor.
          Plan descriptions are processed on the device and are not sent to Lamp Bible.
        </p>
        <p>
          Paired with a Mac, the reader’s tool panel gains a <strong>Chat</strong> mode for the
          Mac’s chats, with the provider, model and effort yours to choose, and a piece of writing
          gains <strong>Ask the Assistant</strong> — see{' '}
          <a href="#paired-devices">Chats from iPhone and iPad</a> and{' '}
          <Link href="/docs/writing">Writing</Link>. Turn on{' '}
          <strong>Mark the assistant’s changes for review</strong> under Writing in the same settings
          to keep what the assistant changed marked until you have read it, and{' '}
          <strong>Notify when a chat finishes a turn</strong> under Notifications to hear when a
          reply is done — see <a href="#notifications">Notifications</a>.
        </p>
      </Platform>

      <Platform only="mac">
        <h2>Setting up</h2>
        <p>Four providers are supported. Each needs its command-line tool installed and signed in:</p>
        <Table>
          <thead>
            <tr>
              <th>Provider</th>
              <th>Tool</th>
              <th>Signs in</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>OpenAI Codex</td>
              <td>
                <code>codex</code>
              </td>
              <td>In your browser</td>
            </tr>
            <tr>
              <td>Claude Code</td>
              <td>
                <code>claude</code>
              </td>
              <td>In your browser</td>
            </tr>
            <tr>
              <td>OpenCode</td>
              <td>
                <code>opencode</code>
              </td>
              <td>In a terminal, with whichever provider you configure</td>
            </tr>
            <tr>
              <td>Google Antigravity</td>
              <td>
                <code>agy</code>
              </td>
              <td>In a terminal, with a link to open and a code to paste back. Chat only</td>
            </tr>
          </tbody>
        </Table>
        <p>
          With AI on, Settings → AI &amp; Agents lists each provider under{' '}
          <strong>AI Provider Accounts</strong>,
          and whether its tool is installed and connected. <strong>Connect…</strong> starts the
          provider’s own sign-in. Lamp Bible never reads or stores your credentials; they stay with
          the tool. The tool must be on your login shell’s path, which is where installers normally
          put it.
        </p>
        <p>
          Each row also gives the tool’s version, such as “Version 0.170.0 · 0.172.0 available”, with{' '}
          <strong>Update…</strong>, which runs the tool’s own update command in a terminal sheet;
          Lamp installs nothing itself. Where Lamp cannot tell whether a newer version is out, the
          row offers <strong>Check for Update…</strong>.
        </p>
        <p>
          For Claude Code, Codex and OpenCode, the list and an empty chat also show how much of your
          plan’s usage limits you have used. The tool asks its provider when Settings or an empty chat
          opens and the last answer is more than five minutes old; <strong>Refresh</strong> asks again.
        </p>

        <h3>What the AI may see</h3>
        <Table>
          <thead>
            <tr>
              <th>Setting</th>
              <th>Default</th>
              <th>Effect</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Allow agents to query Lamp modules</td>
              <td>On</td>
              <td>Gives the AI read-only tools to search and read your installed modules</td>
            </tr>
            <tr>
              <td>Module Access</td>
              <td>Enabled modules</td>
              <td>
                Whether Reader Chat and writing agents see only modules you have enabled, or all of
                them
              </td>
            </tr>
            <tr>
              <td>Include personal writing, notes, and highlights</td>
              <td>Off</td>
              <td>Lets the tools read your own notes, highlights and writing, and your other chats, too</td>
            </tr>
          </tbody>
        </Table>
        <p>
          Library tools can search and read passages, commentary, dictionaries, books, plans and
          quizzes, analyse Strong’s numbers, and look up places for a map slide. They can read
          personal study content and your other
          Reader Chat and writing chats if you enable it.
          Creating writings, replacing drafts from other apps and adding plans require separate
          permissions, all off by default. See <a href="#start-writing">Reader Chat</a> and{' '}
          <a href="#other-apps">Using Lamp in other apps</a>. Use <strong>Test Module Tools</strong>{' '}
          to check the connection.
        </p>

        <h3 id="model">Provider, model and effort</h3>
        <p>
          Click the row at the top of a chat, which names its provider, model and passage, to show
          the provider, model and effort menus. The row opens by itself when the provider is not
          connected. The model menu offers the provider’s default and model aliases, such as <code>opus</code>,{' '}
          <code>sonnet</code> and <code>haiku</code> for Claude Code. Choose{' '}
          <strong>Other Model…</strong> to enter a name, which Lamp passes to the provider unchanged.
          Claude Code offers effort levels from low to max; Codex accepts a typed value; OpenCode
          lists the variants supported by its installed tool. Antigravity lists the models your plan
          offers by name, and the effort menu shows the thinking levels of the model chosen, which
          differ by model; some have none. Each chat has its own settings.
        </p>

        <h2 id="skills">Study skills</h2>
        <p>
          Lamp’s agents come with two skills for questions about scripture, which they read before
          answering one:
        </p>
        <ul>
          <li>
            <strong>sola-scriptura</strong> assesses claims against quoted scripture, which it
            receives as God’s inspired word and its own authority, read by the rest of scripture. For
            a single claim, it explains whether the text establishes it. For a draft, it classifies
            each claim as stated, entailed, inferred, imported, unsupported or contrary, and ranks
            findings by their importance to the argument. A reading drawn from an echo, a pattern or
            a type is graded by how well the texts carry it, from drawn to not shown, and questions
            of prophecy follow principles credited to Jonathan Burke’s{' '}
            <em>More Sure Word of Prophecy</em>, each checked against the texts it rests on.
          </li>
          <li>
            <strong>original-languages</strong> examines Hebrew or Greek words and their parsing,
            compares translations and checks claims about the original text, and traces Greek words to
            the Hebrew they translate in the Septuagint.
          </li>
        </ul>
        <p>
          Both skills instruct agents to assess claims against scripture. They look passages up rather than quoting from memory,
          report a commentary’s view as that commentary’s, and distinguish the contents of your library from evidence for an interpretation. They use a module you name, otherwise the bundled TAHOT, TAGNT, BDB and TBESG, and mention once any other module you have that bears on the question. Writing agents and Reader Chat have both
          unless you change it in Settings → AI &amp; Agents → Skills;{' '}
          <a href="#other-apps">other apps</a> get them as prompts.
        </p>

        <h2>Reader Chat</h2>
        <p>
          <strong>Reader Chat</strong> (⇧⌘J, or <strong>Chat</strong> in the toolbar) opens beside the reader
          once AI is on.
          Ask about the chapter on screen, or name any other passage. It answers from your modules
          through the read-only tools, and cannot edit files or run commands.
        </p>
        <p>
          Each message includes your current chapter, translation, selected verse and selected words
          with their verse references. Selected words show in a chip over the message field, with
          their place; its × button, <strong>Send Without the Selection</strong>, leaves them out of
          the next message. Enabling <strong>Include personal writing, notes, and highlights</strong>{' '}
          also sends your notes and highlights for that chapter. When disabled, the chat is told that
          this content is not shared. The card under the row at the top of the chat lists what the
          next message will include.
        </p>
        <p>
          The chat looks only in the modules your Module Access setting allows, so a module you have
          hidden stays out of its answers unless you choose all installed modules. The same card says
          what it can reach.
        </p>
        <p>
          Replies appear as they are generated. Claude Code also shows its current tool and passage;
          completed replies list the tools used beneath your question. Replies continue when you
          close the chat, switch to Study Tools or leave the reader, and a{' '}
          <a href="#notifications">notification</a> can tell you when one finishes. Messages sent during a reply
          are queued. You can edit, prioritise or remove queued messages, and the queue survives
          quitting the app. <strong>Stop and Send</strong> on a queued message stops the reply and
          sends that message first; OpenCode chats do not offer it, so their messages wait for the
          reply to end.
        </p>
        <p>
          If a reply fails or you stop it, queued messages wait until you choose{' '}
          <strong>Send Them</strong>. Stopping an OpenCode reply interrupts OpenCode first, as
          Control-C would; Lamp cannot confirm that it stopped, so the chat may add “OpenCode may
          still be finishing the step it was on.” A reply stops when you reach a usage limit, or after ten minutes
          with no word from the provider, and the chat warns you as you near a limit. A chat billed to
          an API key rather than your subscription says so. Quitting Lamp stops replies in progress.
        </p>
        <p>
          Each reader tab retains its chat across launches. Use <strong>Chats</strong> to start or
          reopen a conversation, or search its questions and replies. The list identifies chats open
          in other tabs. Right-click a question and choose <strong>Fork From Here</strong>{' '}to start
          a separate conversation from that point. In Settings → AI &amp; Agents,{' '}
          <strong>Keep chats for</strong> sets retention from the last use (two months by default).
          Empty chats are discarded. Reader Chat conversations stay on the Mac and do not sync, though
          a <a href="#paired-devices">paired iPhone or iPad</a> can follow them.
        </p>
        <p id="start-writing">
          Choose <strong>Start a Writing</strong> at the end of the chat’s top row to create a document and copy
          the conversation into its agent chat. To copy only part, right-click a question and choose{' '}
          <strong>Start a Writing from Here…</strong>. The chats are independent after copying:
          Reader Chat stays on this Mac, while the writing’s chat syncs. The new chat marks the end of the copied conversation; the original links to writings created from it.
        </p>
        <p>
          To let an agent create a writing, enable <strong>Allow agents to start a writing</strong>{' '}
          in Settings → AI &amp; Agents → Reader Chats. This is off by default and permits creation
          only, not changes to or deletion of existing writings.
        </p>

        <h2>Writing with an agent</h2>
        <p>
          Choose <strong>Assistant</strong> in the writing editor’s toolbar to open the document’s
          workspace. A row at the top names the provider, model and writing and whether it is
          connected; click it to show the setup: provider, model, effort, Chat or Terminal, the
          draft, context and skills. It opens by itself when the provider needs connecting. At the
          row’s end are <strong>New Chat</strong> and, for Claude Code, Codex and Antigravity, the
          shield button for <a href="#full-access">full access</a>. The editor and agent share the
          draft. Changes are saved in <strong>Revisions</strong>,
          where you can undo them or restore an earlier version. If you and the agent edit a file
          at the same time, you choose which version to keep. The agent receives the active filename
          and selected text, so you can select a paragraph and ask about it; the selection shows in a
          chip over the message field, as in Reader Chat.
        </p>
        <ul>
          <li>
            <strong>Chat</strong> is where you talk to the agent; an empty chat suggests a few ways
            to start. Edits appear in the draft and are saved in Revisions. When the agent asks to
            run a command, a card in the chat shows it with <strong>Allow</strong> (once) and{' '}
            <strong>Deny</strong>. Claude Code’s card adds <strong>Always Allow</strong> for that
            kind of request, saved in the writing on this Mac and listed under{' '}
            <strong>Saved Permissions</strong> in the chat’s header, where each can be removed.
            Codex asks when a command needs to run outside its sandbox, and Antigravity asks for
            every command; both cards add <strong>Allow for This Chat</strong>, which runs that exact
            command in that folder again without asking until you start a new chat. Lamp does not
            sandbox Antigravity, and its card says so.
            New messages queue while the agent works, each with <strong>Stop and Send</strong>{' '}
            as in Reader Chat; closing the pane does not stop it. In a Codex chat the button reads{' '}
            <strong>Steer</strong> once Codex has started the turn, and puts your words into the
            running turn, which carries on with them.
            <p>
              In a reply, a link to one of the writing’s documents opens its tab, at the place it
              links to, and is labelled with the tab’s name, such as <strong>Main Prose</strong>; a
              label that only cites a line shows as ¶. A link to a picture, video, audio file or PDF
              opens a copy of it; any other file is shown in Finder.
            </p>
            <p>
              An Antigravity chat has a <strong>Mode</strong> menu with Antigravity’s own modes.{' '}
              <strong>default</strong> and <strong>plan</strong> put every edit and command to Lamp.
              In a writing, <strong>accept-edits</strong> lets the assistant change the writing’s
              files without asking, and <strong>auto</strong> also runs commands without asking;
              each says so when chosen. After every turn Lamp still marks the changes for review
              and puts its own instructions back.
            </p>
            <p>
              Right-click a question and choose <strong>Undo This Turn…</strong> to restore the draft
              from before that turn and remove that turn and later messages. This also replaces your
              subsequent edits. The restoration is saved in Revisions and can be undone.
            </p>
          </li>
          <li>
            <strong>Terminal</strong> runs the provider’s own tool directly, continuing the same
            session, for anything the chat does not offer. Antigravity runs in Chat only.
            <p>
              Before it opens, Lamp checks the settings files in the writing that the tool reads,
              since an agent working there can write them. If they hold anything Lamp did not put
              there, a sheet, “This writing’s settings hold things Lamp didn’t put there”, shows each
              one, with <strong>Open Anyway</strong> and <strong>Don’t Open</strong>. If they are only
              permissions saved for Claude, it asks “Keep the permissions saved for Claude?”, with{' '}
              <strong>Keep and Open</strong> and <strong>Don’t Open</strong>. Lamp asks again if any
              of them changes. If a chat in the writing is still replying,{' '}
              <strong>Stop Chat and Open Terminal</strong> stops it first.
            </p>
            <p>
              While Claude Code runs in the Terminal, the writing’s chats wait, saying “Claude is
              running in this writing’s Terminal. Chats here wait until that session ends.”{' '}
              <strong>End Terminal Session</strong> ends it, and its last turns come into the chat
              before anything is sent.
            </p>
          </li>
          <li>
            <strong>Context</strong> holds files you add for the agent to read — sources, a previous
            talk, notes — as read-only copies.
          </li>
          <li>
            <strong>Skills</strong> are instructions the agent can follow, ticked for each writing.
            Lamp’s own are listed by title with <strong>View</strong>:{' '}
            <strong>Build a slide deck</strong> (build-lamp-deck), which turns the writing into a{' '}
            <Link href="/docs/presenting">Slide Studio deck</Link> and can render an animation into a
            slide’s video, and the two <a href="#skills">study skills</a>, which can audit the draft.
            For a deck, the agent can also bring in a video it made with another program, as a
            silent loop or a clip with sound, saved as HEVC up to 4K; draw a slide design page into
            the still Lamp shows; find where words in each of the theme’s colours can stand on a
            slide’s picture with no cover behind them; and work on the deck file in the workspace
            directly.
            Your own follow with <strong>Edit</strong>. The section’s menu has{' '}
            <strong>New Skill…</strong> and <strong>Manage Skills…</strong>. A skill opens in its own
            window, with any reference files it carries.
          </li>
        </ul>
        <p>
          In Settings → AI &amp; Agents, <strong>Skills</strong> sets where each of Lamp’s skills is
          used: <strong>Writings and reader chats</strong>, <strong>Writings only</strong>, or{' '}
          <strong>Off</strong>, which takes it away from every writing, reader chat and connected
          app. <strong>Your Skills</strong> lists the skills you wrote, kept in your library and
          synced to your other Macs, each with <strong>Use in</strong>, <strong>Edit…</strong> and{' '}
          <strong>Remove…</strong>, which takes it out of every writing and reader chat that uses it.
        </p>
        <Figure whole caption="Settings → AI & Agents: where each of Lamp’s skills is used, and a skill of your own.">
          <SettingsSkillsArt />
        </Figure>
        <p>
          The workspace’s documents and review marks sync with the writing and reach iPhone and iPad.
          Its sources, chats, revision history and your skills sync between Macs when{' '}
          <strong>Sync writing workspaces from this Mac</strong> is on in Settings → Sync. It is off
          for a new library, and on for a Mac that synced them before; turning it on downloads every
          source already on the server.
        </p>

        <h3 id="full-access">Full access</h3>
        <p>
          A Claude Code, Codex or Antigravity writing chat can work without asking. Click the shield
          button, <strong>Full Access…</strong>; Lamp asks “Give ⟨provider⟩ full access in this
          chat?”, and <strong>Turn On Full Access</strong> turns it on. The agent then runs commands
          and changes files without asking, anywhere your Mac account can, not only in this writing:
          your other writings, Lamp’s library, and the settings other chats start from. A strip over
          the message field says so while it is on.
        </p>
        <p>
          It applies from your next message and lasts until you choose{' '}
          <strong>Turn Off Full Access</strong>, start a new chat, or quit Lamp. Turning it off stops
          a reply sent with it, and while one runs the button reads{' '}
          <strong>Turn Off Full Access and Stop</strong>. Each message sent this way is marked{' '}
          <strong>Sent with full access on</strong>. Reader chats never have it, and messages sent
          from a paired iPhone or iPad still ask.
        </p>

        <h3 id="review">Reviewing the assistant’s changes</h3>
        <p>
          Turn on <strong>Mark the assistant’s changes for review</strong> in Settings → AI &amp;
          Agents to keep every passage the assistant changes marked until you have read it. A later
          change marks it again, and what you clear stays cleared on all your devices.
        </p>
        <ul>
          <li>
            The toolbar shows how many passages are left, such as <strong>3 to Review</strong>. Its
            menu has <strong>Mark Selection as Reviewed</strong>,{' '}
            <strong>Mark All as Reviewed</strong>, <strong>Restore Original Wording…</strong>,{' '}
            <strong>Next Change</strong> and <strong>Previous Change</strong>.
          </li>
          <li>
            Marks show while you edit; the preview shows the writing as it reads. If the visual
            editor cannot mark some passages in place, the count shows a warning, and Markdown
            shows every one.
          </li>
          <li>
            In the visual editor, ✓ beside a paragraph clears its marks, and ↺ shows the passage now
            and as it was, with a button to restore it. In either editor, right-click a marked passage
            for <strong>Mark as Reviewed</strong> and <strong>Restore Original Wording…</strong>.
          </li>
          <li>
            Restoring asks first, and ⌘Z undoes it. The assistant is told what you put back, so it
            does not make the same change again. A passage you have edited since cannot be restored;
            mark it as reviewed instead.
          </li>
          <li>
            Companion documents are marked too, including one the assistant wrote from scratch.
          </li>
        </ul>

        <Callout tone="warn" title="What a writing agent sees">
          <p>
            A writing agent can always read its document, metadata, companion files and added context,
            and is told which of its changes you have not yet reviewed, regardless of the
            personal-content setting. It can also use web search or shell commands when its provider
            tool’s settings, your answer on its card or <a href="#full-access">full access</a>{' '}
            allow them. A Claude Code chat starts from your
            own Claude settings only, never from settings files inside the workspace. Building decks requires Python 3;
            macOS offers to install it on first use.
          </p>
        </Callout>

        <h2 id="other-apps">Using Lamp in other apps</h2>
        <p>
          The same library tools can be used from an AI app you already run — Claude Desktop, Codex,
          Cursor or opencode — through the Model Context Protocol. Turn them on in Settings → AI &amp;
          Agents, under <strong>Use Lamp in Other Apps</strong>, once AI is on:
        </p>
        <Table>
          <thead>
            <tr>
              <th>Setting</th>
              <th>Default</th>
              <th>Effect</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Allow other apps to read my library</td>
              <td>Off</td>
              <td>Lets an app you have set up use Lamp’s read-only tools</td>
            </tr>
            <tr>
              <td>Allow other apps to change my writings</td>
              <td>Off</td>
              <td>Lets an agent in that app replace a writing’s draft</td>
            </tr>
            <tr>
              <td>Allow other apps to add reading plans</td>
              <td>Off</td>
              <td>Lets an agent in that app add a reading plan, and nothing else</td>
            </tr>
          </tbody>
        </Table>
        <p>
          All three need <strong>Allow agents to query Lamp modules</strong>, and the last two need
          reading allowed as well. What an app may read follows the same Module Access and
          personal-content settings as Lamp’s own agents.
        </p>

        <h3>Setting an app up</h3>
        <p>Once reading is allowed, the section lists the apps it can set up:</p>
        <ul>
          <li>
            <strong>Add to Claude Desktop…</strong> builds a bundle and opens it in Claude Desktop,
            which asks you before installing it.
          </li>
          <li>
            For opencode, Codex and Cursor — or Claude Desktop by hand — <strong>Copy</strong> puts a
            snippet on the clipboard, and the section names the file to paste it into.
          </li>
        </ul>
        <p>
          Lamp never edits another app’s settings. Each snippet names a small launcher in Lamp’s
          Application Support folder, which finds the app wherever it is installed, so the setup keeps
          working when Lamp moves or updates.
        </p>

        <h3>What the app can do</h3>
        <p>
          An app set up this way has the read-only tools a writing agent has: it can search your
          library, read passages, commentary, dictionaries, books, plans and quizzes, analyse a
          Strong’s number, check, fill in and draw a deck, find where words can stand on a slide’s
          picture with no cover behind them, and lay out a reading plan without adding it. An app that offers prompts also gets Lamp’s skills as prompts:{' '}
          <strong>Build a Lamp deck</strong>, <strong>Audit writing against scripture alone</strong>{' '}
          and <strong>Read the Hebrew or Greek</strong>.
        </p>
        <p>
          Enable <strong>Allow other apps to add reading plans</strong> to let an agent create
          a plan for the passages you specify. Lamp adds it to the library and Today when it next
          reads the library. This permission does not allow changes to or deletion of existing content.
          With <strong>Allow agents to start a writing</strong> also enabled, the agent can create
          an empty writing or one with a draft. No Lamp conversation is copied into it.
        </p>
        <p>
          An agent can also prepare writing for import: it checks markdown files against your
          library without changing anything, and with <strong>Allow agents to start a writing</strong>{' '}
          on, sends them to Lamp’s import review, where nothing is imported until you tick it. See{' '}
          <Link href="/docs/import-export#writing-import">Import &amp; export</Link>.
        </p>
        <p>
          With personal content allowed, it can also read your Reader Chat and writing chats, and the
          writings that have an agent workspace —
          any writing whose Assistant you have opened. With{' '}
          <strong>Allow other apps to change my writings</strong> on, it can replace one’s draft:
        </p>
        <ul>
          <li>
            The change is refused if you or another agent have changed the draft since the app read
            it, so it cannot write over words it has not seen.
          </li>
          <li>
            Lamp takes the new draft in when you next open that writing’s agent workspace, and records
            it in Revisions like any agent’s edit. If you have edited the writing in the meantime, your
            text stays, and the other app’s version is kept in Revisions instead.
          </li>
        </ul>
      </Platform>

      <h2 id="paired-devices">Chats from iPhone and iPad</h2>
      <p>
        An iPhone or iPad can read, continue and start the Mac’s chats while Lamp Bible is open on
        the Mac. The chats run on the Mac, with its providers and the same library access as a chat
        there. The two connect over your local network, or over Tailscale when you are away. The
        connection is encrypted between the two devices, and nothing passes through Lamp Bible.
      </p>
      <ol>
        <li>
          On the Mac, open Settings → AI &amp; Agents. Under <strong>Chats on iPhone and iPad</strong>,
          turn on <strong>Allow chats from paired devices</strong> and choose{' '}
          <strong>Pair a Device…</strong> to show a code.
        </li>
        <li>
          On the iPhone or iPad, with AI features on, switch the reader’s tool panel to{' '}
          <strong>Chat</strong>, and allow Local Network access when asked. Once it finds the Mac,
          tap <strong>Scan Pairing Code</strong>, or type the code, and tap <strong>Pair</strong>. A
          code works once.
        </li>
      </ol>
      <p>
        The panel then lists the Mac’s reader chats and writing chats to read and continue, or you
        can ask about the verse you are on to start one; each message goes with the verse and
        translation in view. Replies appear as they are written, laid out with their headings, lists,
        quotations, code and tables, and the stop button beside the field ends one.
        Chats about a writing from a module are read-only. <strong>Choose Another Mac</strong> and{' '}
        <strong>Forget This Mac</strong> change the pairing; on the Mac, <strong>Forget</strong>{' '}
        removes a device.
      </p>
      <p>
        Tailscale does not carry the local network’s discovery, so over a tailnet the device
        reaches the Mac by address instead. With the Mac on your tailnet, Settings → AI &amp;
        Agents shows its address under <strong>Over Tailscale</strong>, and the pairing code
        carries it, so a device that scanned the code can reach the Mac anywhere on the tailnet
        with nothing typed. Otherwise, tap <strong>Connect by Address…</strong> below the list of
        Macs in the Chat panel and type the address as the Mac shows it. The phone looks nearby
        first; when the Mac does not show within a few seconds, it tries the addresses it knows for
        that Mac, and uses one only once the Mac there proves it is the one paired. Addresses are
        listed under the Mac’s name, and touching and holding one offers{' '}
        <strong>Forget Address</strong>. Lamp listens on its own port, 47381, so the address stays
        the same; if another app holds that port, the address shows the port Lamp was given
        instead, which changes when Lamp next opens. Pairing over Tailscale works as it does nearby.
      </p>
      <p>
        The row over the message field names the provider, the model and what the chat is about, as
        the row over a chat on the Mac does. Tap it for the provider, model and effort menus — the
        names each provider offers, its default, or one you type — and a card saying what each
        message is sent with. A choice in an open chat changes the chat on the Mac too, once any
        reply has finished; over a new chat, it is what the chat starts with. The row opens by
        itself when the provider is not signed in on the Mac, which is where you sign in.
      </p>
      <p>
        In a piece of writing, <strong>Ask the Assistant</strong> sends your question, with any words
        you selected, to that writing’s assistant on the Mac. Your latest edits are sent first, and
        what the assistant changes arrives with your library’s next sync.
      </p>
      <p>
        When a turn waits on your answer, the panel shows the request as a card: the command, in
        monospace and numbered by line when it has several, the folder it runs in, the agent’s
        reason under “⟨Provider⟩ says”, and “1 of 2” when more than one waits.{' '}
        <strong>Allow Once</strong> can be tapped once you have scrolled to the end of the command;{' '}
        <strong>Deny</strong> is always there. A request the phone cannot show whole, or one that
        is not a command, can only be denied there, and says “This command can’t be shown in full
        here, so it can only be allowed on your Mac.” or “This can only be allowed on your Mac.” In
        a short panel the card is a line with <strong>Review</strong>, which opens it. Where an
        answer may not have reached the Mac, <strong>Check Again</strong> asks whether the request
        still waits, without sending the answer again. The first answer, on the Mac or any device,
        is the one taken.
      </p>
      <Figure whole caption="A reader chat waiting on an answer: the request’s card, with each space in the command marked so none can be misread.">
        <PhoneChatArt approval />
      </Figure>
      <p>
        When you come back to Lamp after the connection has dropped, the phone finds the same Mac
        again and reconnects to it alone, never to another that happens to show. If it cannot, the
        panel says so, with <strong>Try Again</strong> and <strong>Choose Another Mac</strong>.
      </p>

      <h2 id="notifications">Notifications</h2>
      <p>
        A reply can take minutes. Turn on <strong>Notify when a chat finishes a turn</strong>, under
        Notifications in Settings → AI &amp; Agents on the Mac or Settings → AI Features on iPhone
        and iPad, to be told when one finishes while you are elsewhere. Lamp asks for the system’s
        permission when you turn it on. Nothing is sent for a chat on screen, or for a reply you
        stopped.
      </p>
      <ul>
        <li>
          On the Mac, it covers Reader Chat and writing assistants, in Chat or in Terminal, but not a
          turn a phone asked for. A reply stopped by a usage limit, or after ten minutes with no word
          from the provider, is told, since it needs you. Click the notification to go back to the
          chat, or to the writing with its assistant open. Each chat keeps one notification, the
          latest.
        </li>
        <li>
          On iPhone and iPad, it covers the chats you asked from that device. Tap it to open the
          reader chat in a sheet, or the writing with its assistant open. While Lamp is open the
          phone hears the end itself. With Lamp closed, the Mac tells it through iCloud, when both
          are signed in to the same account, so your other devices on that account may show it too.
        </li>
      </ul>
      <p>
        A turn that stops to wait for your answer is told the same way, as “⟨Provider⟩ is waiting
        for your answer.”: on the Mac for a chat you are not watching, and on iPhone and iPad for a
        turn that device asked for. It names no command, and it is removed once the request is
        answered.
      </p>
      <p>
        <strong>Show the start of the reply</strong> puts the reply’s opening words in the
        notification. Turn it off to keep them out of Notification Center. The Mac’s setting also
        decides whether those words go into iCloud for the phone at all.
      </p>

      <h2>Privacy</h2>
      <p>
        Apple Intelligence processes plan descriptions on the device. On the Mac, Reader Chat
        and writing agents send messages and retrieved content to your chosen provider — OpenAI,
        Anthropic, Google, or the one OpenCode is set up for — under its terms and privacy policy.
        No provider tool starts unless you connect a provider, and usage checks go from the tool to
        its own provider. A paired iPhone or iPad talks only to your Mac, over your local network or
        Tailscale. With Lamp closed on the phone, a finished turn reaches it
        through your own iCloud account. Content read by another AI app, including your chats when
        personal content is allowed, goes to that app’s provider under its terms.
      </p>
      <p>
        Lamp Bible does not operate or proxy these services and does not receive your conversations.
        See the <Link href="/privacy/apps">app privacy declaration</Link>.
      </p>
    </DocPage>
  )
}
