import type { Metadata } from 'next'
import Link from 'next/link'
import { Platform } from '@/components/docs/Platform'
import { DocPage, Callout, Figure, Table } from '@/components/docs/DocPage'
import { PhoneApprovalArt, SettingsSkillsArt } from '@/components/home/art'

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
      intro="Connect your own AI account to discuss passages or edit drafts. Library lookups are read-only."
    >
      <p>
        AI features are optional and off by default. On iPhone, iPad and Mac, Apple Intelligence can
        draft a <Link href="/docs/reading-plans">reading plan</Link> from a plain-English
        description on-device, and system Writing Tools work in the editor. On the Mac, Reader Chat
        and writing agents use your AI provider’s CLI tool with read-only access to your library,
        and a paired iPhone or iPad can continue those chats. Lamp Bible does not run an AI service.
      </p>

      <h2 id="turning-on">Turning it on</h2>
      <p>
        Enable <strong>Show AI Features</strong>{' '}in Settings → AI &amp; Agents on Mac (or Settings →{' '}
        <strong>AI Features</strong> on iPhone and iPad). The toggle syncs across your devices and
        controls plan generation, system Writing Tools in Lamp, review marks on assistant edits,
        Reader Chat, writing agents, <a href="#paired-devices">paired device chats</a> and{' '}
        <a href="#other-apps">external app access</a>. Turning it off hides these features and
        revokes external access while keeping your existing chats and drafts.
      </p>

      <Platform only="ios">
        <h2>On iPhone and iPad</h2>
        <p>
          On iOS 26 with Apple Intelligence, enabling <strong>Show AI Features</strong> unlocks{' '}
          <strong>Make from Description</strong> for{' '}
          <Link href="/docs/reading-plans">reading plans</Link> and system Writing Tools in the
          editor. Descriptions are processed on-device.
        </p>
        <p>
          When paired with a Mac, the More menu of the reader’s tool panel gains{' '}
          <strong>Chat</strong>, which covers the panel with your Mac’s chats (with provider, model
          and effort controls), and documents gain{' '}
          <strong>Ask the Assistant</strong>—see{' '}
          <a href="#paired-devices">Chats from iPhone and iPad</a> and{' '}
          <Link href="/docs/writing">Writing</Link>. In Settings → AI Features, you can also enable{' '}
          <strong>Mark the assistant’s changes for review</strong> and{' '}
          <strong>Notify when a chat finishes a turn</strong> (see{' '}
          <a href="#notifications">Notifications</a>).
        </p>
      </Platform>

      <Platform only="mac">
        <h2>Setting up</h2>
        <p>Four CLI providers are supported. Install and sign in to whichever you use:</p>
        <Table>
          <thead>
            <tr>
              <th>Provider</th>
              <th>Tool</th>
              <th>Sign-in</th>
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
              <td>In Terminal, using whichever provider you configure</td>
            </tr>
            <tr>
              <td>Google Antigravity</td>
              <td>
                <code>agy</code>
              </td>
              <td>In Terminal (open link and paste code). Chat only</td>
            </tr>
          </tbody>
        </Table>
        <p>
          Once AI is enabled, Settings → AI &amp; Agents lists each provider under{' '}
          <strong>AI Provider Accounts</strong>, showing install status, connection status and CLI
          version. Click <strong>Connect…</strong> to launch the provider’s own sign-in; Lamp Bible
          never reads or stores your credentials. The CLI must be on your login shell’s{' '}
          <code>PATH</code>.
        </p>
        <p>
          For OpenCode and Antigravity, <strong>Connect…</strong> runs the tool’s sign-in command in
          a terminal sheet. Each tool’s own command also works in Terminal: <code>codex login</code>,{' '}
          <code>claude auth login</code>, <code>opencode auth login</code> or{' '}
          <code>agy acp --login</code>.
        </p>
        <p>
          When an update is available, click <strong>Update…</strong> to run the tool’s update
          command, or Homebrew’s, in a terminal sheet (or <strong>Check for Update…</strong> if the version cannot
          be checked automatically). For Claude Code, Codex and OpenCode, Settings and empty chats
          also show your remaining plan usage, refreshed when opened (at most once every five
          minutes) or on demand via <strong>Refresh</strong>.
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
              <td>Gives the AI read-only tools to search and read installed modules</td>
            </tr>
            <tr>
              <td>Module Access</td>
              <td>Enabled modules</td>
              <td>
                Controls whether agents see only enabled modules or all installed modules
              </td>
            </tr>
            <tr>
              <td>Include personal writing, notes, and highlights</td>
              <td>Off</td>
              <td>Allows tools to read your notes, highlights, documents and other chats</td>
            </tr>
          </tbody>
        </Table>
        <p>
          Read-only library tools can search and read passages, commentaries, dictionaries, books,
          plans and quizzes, analyse Strong’s numbers, and look up biblical places for maps.
          Creating documents, editing drafts from other apps and adding reading plans each require
          separate opt-in permissions (see <a href="#start-writing">Reader Chat</a> and{' '}
          <a href="#other-apps">Using Lamp in other apps</a>). Click{' '}
          <strong>Test Module Tools</strong> to verify the setup.
        </p>

        <h3 id="model">Provider, model and effort</h3>
        <p>
          Click the header row at the top of any chat to change its provider, model and effort level
          (it expands automatically if the provider isn’t connected). Choose the provider’s default,
          an alias such as <code>opus</code>, <code>sonnet</code> or <code>haiku</code> for Claude
          Code, or <strong>Other Model…</strong> to pass a custom model name directly. Effort
          options follow each provider: low-to-max presets for Claude Code, a typed value for Codex,
          installed tool variants for OpenCode, and per-model thinking levels for Antigravity. Each
          chat stores its own settings.
        </p>

        <h2 id="skills">Study skills</h2>
        <p>
          Lamp’s agents include two built-in skills for biblical study:
        </p>
        <ul>
          <li>
            <strong>sola-scriptura</strong> — evaluates claims against scripture, treating scripture
            as its own authority. For a single claim, it checks whether the cited passages support
            it. For a draft, it classifies claims (stated, entailed, inferred, imported, unsupported
            or contrary), grades typological or echo readings by textual support, and applies
            prophetic principles credited to Jonathan Burke’s <em>More Sure Word of Prophecy</em>.
          </li>
          <li>
            <strong>original-languages</strong> — checks Hebrew and Greek words and parsing,
            compares translations, verifies original-language claims, and traces Greek terms to the
            Hebrew words they translate in the Septuagint.
          </li>
        </ul>
        <p>
          Both skills instruct agents to look passages up directly, attribute commentary views to
          their authors, and distinguish module lookup results from proof of an interpretation. They
          use any module you specify, defaulting to the bundled TAHOT, TAGNT, BDB and TBESG, and
          mention relevant installed modules once. Configure where each skill runs in Settings → AI
          &amp; Agents → Skills; <a href="#other-apps">external apps</a> receive them as prompts.
        </p>

        <h2>Reader Chat</h2>
        <p>
          Open <strong>Reader Chat</strong> (⇧⌘J, or <strong>Chat</strong> in the toolbar) beside
          the reader to discuss the current chapter or any other passage. Reader Chat has read-only
          library tools and cannot edit files or run commands.
        </p>
        <p>
          Each message sends your current chapter, translation, selected verse and any selected
          text. Selected text appears as a removable chip above the input field (
          <strong>Send Without the Selection</strong>). If{' '}
          <strong>Include personal writing, notes, and highlights</strong> is enabled, your notes
          and highlights for the current chapter are included too. The summary card below the chat
          header lists exactly what the next message sends and which modules the chat can access.
        </p>
        <p>
          Replies stream live, listing the tools used beneath your question (Claude Code also shows
          the active tool and passage mid-reply). Replies continue in the background if you close
          the panel or leave the reader, and can trigger a{' '}
          <a href="#notifications">notification</a> when done. Messages sent mid-reply join a
          persistent queue that you can edit, reorder or remove. Click{' '}
          <strong>Stop and Send</strong> on a queued message to interrupt the current reply and send
          it immediately (OpenCode chats wait for the active reply to finish).
        </p>
        <p>
          If a reply fails or is stopped, queued messages pause until you click{' '}
          <strong>Send Them</strong>. Stopping an OpenCode reply sends an interrupt signal, though
          OpenCode may still finish its active step. Replies stop automatically if you hit a usage
          limit or receive no response for ten minutes (with warnings as you approach limits), or
          when you quit Lamp. Claude Code and Codex chats that report using an API key say so, since
          they’re billed by use rather than to your plan.
        </p>
        <p>
          Each reader tab remembers its chat across launches. Use <strong>Chats</strong> to switch
          or search conversations (chats open in other tabs are marked), or right-click any question
          and choose <strong>Fork From Here</strong>{' '}to branch a new conversation. Set retention in
          Settings → AI &amp; Agents → <strong>Keep chats for</strong> (default: two months; empty
          chats are discarded). Reader Chat stays on your Mac and does not sync, though a{' '}
          <a href="#paired-devices">paired iPhone or iPad</a> can view and continue it.
        </p>
        <p>
          To see all your chats, choose <strong>Chats</strong> in the sidebar. It lists reader and
          writing chats together, with a filter for each. Clicking a writing chat opens its writing.
          To delete several reader chats at once, click <strong>Select</strong>, or hold Command or
          Shift as you click. While you are selecting, the <strong>Select</strong> menu can also
          choose every reader chat in the list that hasn’t been used for a set time.
          Deleted chats go to the Trash.
        </p>
        <p id="start-writing">
          Click <strong>Start a Writing</strong> in the chat header (or right-click a question and
          choose <strong>Start a Writing from Here…</strong>) to create a new document with the
          conversation copied into its agent workspace. From there, the two chats are independent:
          Reader Chat stays local while the document’s workspace chat syncs. To let agents create
          new documents automatically, enable <strong>Allow agents to start a writing</strong>{' '}in
          Settings → AI &amp; Agents → Reader Chats (off by default; allows creation only).
        </p>

        <h2>Writing with an agent</h2>
        <p>
          Click <strong>Assistant</strong> in the Mac writing editor to open a document’s agent
          workspace. The header row shows the provider, model, connection status,{' '}
          <strong>New Chat</strong> and (for Claude Code, Codex and Antigravity) the{' '}
          <a href="#full-access">full access</a> shield; click the header to switch provider, model,
          effort, Chat/Terminal mode, context files and skills.
        </p>
        <p>
          You and the agent edit the same draft, with every change saved in{' '}
          <strong>Revisions</strong> so you can undo or restore earlier versions. If you both edit at
          once, your text stays and the agent’s version goes to <strong>Revisions</strong>. Messages
          include the active file name and any selected text, shown in a removable chip above the
          input field.
        </p>

        <h3>Chat mode</h3>
        <p>
          Chat with the agent to draft, revise or review your document. Messages sent while the
          agent works are queued, with <strong>Stop and Send</strong> to interrupt—or{' '}
          <strong>Steer</strong> in Codex to guide an active turn mid-flight. Right-click any
          question and choose <strong>Undo This Turn…</strong> to restore the draft from before that
          turn (saved in Revisions, so it can be undone).
        </p>
        <p>
          When an agent asks to run a shell command, an approval card offers <strong>Allow</strong>{' '}
          (once) and <strong>Deny</strong>:
        </p>
        <ul>
          <li>
            <strong>Claude Code</strong> adds <strong>Always Allow</strong> for that request type,
            saved locally for this document and removable under <strong>Saved Permissions</strong>.
          </li>
          <li>
            <strong>Codex</strong> (outside its sandbox) and <strong>Antigravity</strong> (every
            command; unsandboxed) add <strong>Allow for This Chat</strong> for that exact command in
            that folder.
          </li>
          <li>
            <strong>Antigravity</strong> also has a <strong>Mode</strong> menu. In{' '}
            <code>default</code>, <code>plan</code> and <code>accept-edits</code> it can edit files in
            the document’s workspace without asking you. In <code>auto</code> it can also run some
            commands, and edit some files elsewhere, without asking. Lamp still marks its changes to
            your document for review after each turn.
          </li>
        </ul>
        <p>
          In replies, links to workspace documents open their tab at the referenced line (line-only
          links display as ¶); links to images, video, audio or PDFs open a copy, and other files
          reveal in Finder.
        </p>

        <h3>Terminal mode</h3>
        <p>
          Switch to <strong>Terminal</strong> to run the provider’s CLI directly in the same session
          (not available for Antigravity). Before opening Terminal, Lamp checks workspace tool
          settings files and prompts you if they contain unexpected entries or saved Claude
          permissions. If a chat reply is still running, click{' '}
          <strong>Stop Chat and Open Terminal</strong> first. While Claude Code is active in
          Terminal, chat input pauses until you click <strong>End Terminal Session</strong>, which
          imports recent turns back into Chat.
        </p>

        <h3>Context and skills</h3>
        <ul>
          <li>
            <strong>Context</strong> — attach read-only copies of sources, earlier talks or research
            notes for the agent to read.
          </li>
          <li>
            <strong>Skills</strong> — toggle built-in or custom instruction sets per document.
            Built-in skills include <strong>Build a slide deck</strong> (<code>build-lamp-deck</code>,
            which creates <Link href="/docs/presenting">Slide Studio</Link> decks, renders
            animations or imports external videos as HEVC up to 4K, renders slide designs, and
            locates legible text zones on background images) plus the two{' '}
            <a href="#skills">study skills</a>. Use <strong>New Skill…</strong> or{' '}
            <strong>Manage Skills…</strong> to create and edit custom skills.
          </li>
        </ul>
        <p>
          In Settings → AI &amp; Agents, <strong>Skills</strong> controls whether each built-in
          skill is available in <strong>Writings and reader chats</strong>,{' '}
          <strong>Writings only</strong> or <strong>Off</strong>. Building a slide deck works only in
          a writing, so that skill is either on for writings or off. <strong>Your Skills</strong>{' '}
          manages your custom skills (synced across your Macs) with <strong>Use in</strong>,{' '}
          <strong>Edit…</strong> and <strong>Remove…</strong>.
        </p>
        <Figure whole caption="Settings → AI & Agents: configure where Lamp’s built-in skills and your custom skills apply.">
          <SettingsSkillsArt />
        </Figure>
        <p>
          Companion workspace documents and review marks sync to all your devices (including iPhone
          and iPad). Context sources, agent chats, revision history and custom skills sync between
          Macs when <strong>Sync writing workspaces from this Mac</strong> is enabled in Settings →
          Sync.
        </p>

        <h3 id="full-access">Full access</h3>
        <p>
          For Claude Code, Codex and Antigravity writing chats, click the shield button (
          <strong>Full Access…</strong>) to let the agent run commands and edit files without
          prompting. Be careful: with full access on, the agent has the same file permissions as
          your macOS account—beyond the current document, including other documents, Lamp’s library
          and settings files. A banner above the message field stays visible while active.
        </p>
        <p>
          Full access applies starting with your next message and stays on until you click{' '}
          <strong>Turn Off Full Access</strong> (or <strong>Turn Off Full Access and Stop</strong>{' '}
          during a reply), start a new chat, or quit Lamp. Messages sent this way are tagged{' '}
          <strong>Sent with full access on</strong>. Full access is unavailable in Reader Chat and
          for messages sent from a paired iPhone or iPad.
        </p>

        <h3 id="review">Reviewing the assistant’s changes</h3>
        <p>
          Enable <strong>Mark the assistant’s changes for review</strong>{' '}in Settings → AI &amp;
          Agents to highlight every passage an assistant edits until you check it off. Subsequent
          edits re-mark the passage, and cleared marks sync across all devices.
        </p>
        <ul>
          <li>
            The toolbar shows the remaining count (e.g. <strong>3 to Review</strong>) with a menu
            for <strong>Mark Selection as Reviewed</strong>, <strong>Mark All as Reviewed</strong>,{' '}
            <strong>Restore Original Wording…</strong>, <strong>Next Change</strong> and{' '}
            <strong>Previous Change</strong>.
          </li>
          <li>
            Marks appear in Edit mode (including on companion documents); Preview mode hides them. If
            a change cannot be highlighted inline in visual mode, the count shows a warning and
            Markdown mode displays every mark.
          </li>
          <li>
            In visual mode, click ✓ beside a paragraph to clear its marks, or ↺ to compare and
            restore the original wording. Right-clicking any marked text offers the same actions.
          </li>
          <li>
            Restoring asks for confirmation, supports Undo (⌘Z), and informs the assistant so it
            won’t repeat the change. Passages you’ve edited manually cannot be restored—mark them as
            reviewed instead.
          </li>
        </ul>

        <Callout tone="warn" title="What a writing agent sees">
          <p>
            A writing agent always has access to its document, metadata, companion files, attached
            context and unreviewed change markers, regardless of the personal-content setting. It
            can also use web search or shell commands when permitted by its CLI settings, your
            approval card or <a href="#full-access">full access</a>. Claude Code chats load only
            your personal Claude settings, ignoring any settings files inside the workspace.
            Building slide decks requires Python 3 (macOS offers to install it on first use).
          </p>
        </Callout>

        <h2 id="other-apps">Using Lamp in other apps</h2>
        <p>
          Connect external AI apps—Claude Desktop, Codex, Cursor or OpenCode—to Lamp’s library tools
          over the Model Context Protocol (MCP). Configure access in Settings → AI &amp; Agents
          under <strong>Use Lamp in Other Apps</strong>:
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
              <td>Exposes Lamp’s read-only library tools to configured apps</td>
            </tr>
            <tr>
              <td>Allow other apps to change my writings</td>
              <td>Off</td>
              <td>Allows an external agent to replace a document’s draft</td>
            </tr>
            <tr>
              <td>Allow other apps to add reading plans</td>
              <td>Off</td>
              <td>Allows an external agent to create new reading plans</td>
            </tr>
          </tbody>
        </Table>
        <p>
          All three require <strong>Allow agents to query Lamp modules</strong>; the write options
          also require read access. External apps respect your Module Access and personal-content
          settings.
        </p>

        <h3>Setting an app up</h3>
        <ul>
          <li>
            <strong>Add to Claude Desktop…</strong> generates an extension bundle and opens it in
            Claude Desktop for your confirmation.
          </li>
          <li>
            For OpenCode, Codex and Cursor (or manual Claude Desktop setup), click{' '}
            <strong>Copy</strong> to copy the snippet and paste it into the config file listed.
          </li>
        </ul>
        <p>
          Lamp never modifies another app’s settings directly. Each snippet points to a small
          launcher in Lamp’s Application Support folder that locates the app automatically, so the
          setup survives app moves and updates.
        </p>

        <h3>What external apps can do</h3>
        <p>
          With read access enabled, external apps get the same read-only library tools as Lamp’s
          writing agents—searching and reading modules, analysing Strong’s numbers, checking and
          rendering slide decks, finding legible text zones on slide images, and previewing reading
          plans—plus Lamp’s built-in skills as prompts (<strong>Build a Lamp deck</strong>,{' '}
          <strong>Audit writing against scripture alone</strong> and{' '}
          <strong>Read the Hebrew or Greek</strong>).
        </p>
        <p>
          With <strong>Allow other apps to add reading plans</strong> enabled, agents can add new
          plans (without modifying or deleting existing ones). With{' '}
          <strong>Allow agents to start a writing</strong> enabled, agents can create new documents
          or prepare converted Markdown files for Lamp’s{' '}
          <Link href="/docs/import-export#writing-import">import review</Link>, where nothing is
          added until you approve it.
        </p>
        <p>
          With personal content enabled, external apps can also read your chats and any documents
          that have an agent workspace. If <strong>Allow other apps to change my writings</strong>{' '}
          is on, an agent can propose a replacement draft:
        </p>
        <ul>
          <li>
            Lamp rejects stale edits if you or another agent modified the draft after the external
            app read it.
          </li>
          <li>
            Approved edits import into <strong>Revisions</strong> next time you open the document’s
            workspace. If you edited the draft in the meantime, your text stays intact and the
            external version is saved in Revisions.
          </li>
        </ul>
      </Platform>

      <h2 id="paired-devices">Chats from iPhone and iPad</h2>
      <p>
        While Lamp Bible is open on your Mac, a paired iPhone or iPad can view, continue and start
        Mac chats using the Mac’s AI providers and library access. Devices connect directly over
        your local network—or over Tailscale when away—with end-to-end encryption.
      </p>
      <ol>
        <li>
          On your Mac, open Settings → AI &amp; Agents → <strong>Chats on iPhone and iPad</strong>,
          enable <strong>Allow chats from paired devices</strong>, and click{' '}
          <strong>Pair a Device…</strong> to display a one-time code.
        </li>
        <li>
          On your iPhone or iPad (with AI features enabled), choose <strong>Chat</strong> from the
          More menu of the reader’s tool panel and allow Local Network access. Select your Mac if
          asked, then tap <strong>Scan Pairing Code</strong>, which pairs as soon as it reads the
          code. You can also type the code and tap <strong>Pair</strong>.
        </li>
      </ol>
      <p>
        The reader’s Chat panel lists your Mac’s reader chats, or starts a new chat attached to your
        current verse and translation. To chat about a writing you can edit, open it and tap the chat button at the
        bottom of the screen. The Mac works on its own copy of the writing, so both devices need to{' '}
        <Link href="/docs/sync">sync</Link> the same library. Replies stream with full Markdown formatting and a stop button. Chats linked to a read-only module document are read-only. Use{' '}
        <strong>Choose Another Mac</strong> to switch between Macs.
      </p>

      <h3>Connecting over Tailscale</h3>
      <p>
        Because local discovery does not cross Tailscale, Settings → AI &amp; Agents displays your
        Mac’s tailnet address under <strong>Over Tailscale</strong> and includes it in the pairing QR
        code. Scan that code and your device remembers the address for when you’re away.
      </p>
      <p>
        If you typed the code instead, or are pairing away from home, tap{' '}
        <strong>Connect by Address…</strong> in the Chat panel and enter the address, then scan or
        type a code if asked. If you’re already connected, tap <strong>Choose Another Mac</strong> to
        see that button. Touch and hold a saved address to <strong>Forget Address</strong>.
      </p>
      <p>
        Your iPhone tries local discovery first, then falls back to saved addresses and verifies the
        Mac’s pairing identity before connecting. Lamp listens on port 47381 so the address stays
        stable (if another app holds that port, macOS assigns a temporary port until relaunch).
        After a disconnect, the phone automatically reconnects to the same paired Mac, or offers{' '}
        <strong>Try Again</strong> and <strong>Choose Another Mac</strong>.
      </p>

      <h3 id="forgetting-a-pairing">Forgetting a pairing</h3>
      <p>
        Each device forgets a pairing for itself. To remove it from both, start with the iPhone or
        iPad while it can still connect.
      </p>
      <p>
        <strong>Forget This Mac</strong> takes effect at once, without asking, and any message there that
        hasn’t reached the Mac is lost. Copy anything unsent first. Forgetting a device on the Mac can
        stop a reply that device is waiting for, so let it finish. Chats saved on the Mac are kept.
      </p>
      <ul>
        <li>
          <strong>Chats, on iPhone or iPad</strong> — connect to the Mac in the reader’s Chat panel
          and tap <strong>Forget This Mac</strong> below the list of chats.
        </li>
        <li>
          <strong>Chats, on the Mac</strong>{' '}— in Settings → AI &amp; Agents, with{' '}
          <strong>Allow chats from paired devices</strong> on, click <strong>Forget</strong> beside
          the device.
        </li>
        <li>
          <strong>Presentation remote, on iPhone or iPad</strong> — in{' '}
          <strong>Presentation Remote</strong>, swipe the Mac under <strong>Paired Macs</strong> and
          tap <strong>Forget</strong>.
        </li>
        <li>
          <strong>Presentation remote, on the Mac</strong> — in Slide Studio, click{' '}
          <strong>Remote</strong>, then <strong>Forget</strong> beside the device under{' '}
          <strong>Remembered Remotes</strong>. A remote that is connected stays connected until you quit
          Lamp on the Mac.
        </li>
      </ul>
      <p>
        The device then needs a new code to connect. Some details, such as the Mac’s name or last
        address, can remain on the iPhone or iPad.
      </p>

      <h3>Controls and command approvals</h3>
      <p>
        Tap the header row above the message field to change provider, model or effort level, or to
        see what context each message sends. The choices are the Mac chat’s own, and can’t be changed
        while a reply is running (sign-in itself still happens on the Mac). Inside a document,{' '}
        <strong>Ask the Assistant</strong> sends your question and selected text to that document’s
        assistant on the Mac. With sync on, your latest edits sync first, and assistant edits return
        on the next sync.
      </p>
      <p>
        When the assistant working on a writing asks permission to run a shell command, an approval
        card appears on your phone showing the monospace command, working folder and agent’s reason (tap{' '}
        <strong>Review</strong> if the panel is compact). Scroll to the end of the command to unlock{' '}
        <strong>Allow Once</strong>, or tap <strong>Deny</strong> at any time. Requests that cannot
        be displayed in full (or non-command prompts) can only be approved on the Mac, though you
        can still deny them on your phone. Whichever device responds first takes effect; use{' '}
        <strong>Check Again</strong> if a response may have dropped.
      </p>
      <Figure whole caption="Ask the Assistant on iPhone, waiting for an answer. The command’s spaces are marked so nothing can be misread.">
        <PhoneApprovalArt />
      </Figure>

      <h2 id="notifications">Notifications</h2>
      <p>
        Because long replies can take several minutes, enable{' '}
        <strong>Notify when a chat finishes a turn</strong>{' '}in Settings → AI &amp; Agents (Mac) or
        Settings → AI Features (iPhone and iPad) to get alerted when a background reply finishes.
        Lamp suppresses notifications for the chat currently on screen or replies you stopped.
      </p>
      <ul>
        <li>
          <strong>On Mac</strong> — alerts cover Reader Chat and writing assistants (in Chat or
          Terminal) for turns started on the Mac, as well as replies interrupted by a usage limit or
          10-minute timeout. Clicking the notification jumps straight to the chat. Each chat keeps
          only its latest notification.
        </li>
        <li>
          <strong>On iPhone and iPad</strong> — alerts cover turns started from that device. Tapping
          opens the chat or document with its assistant. If Lamp is open, the phone shows the alert
          itself. To reach a phone where Lamp is closed, a Mac signed in to iCloud also writes a
          short record to your private iCloud database, whether or not notifications are on. It
          includes the chat’s title, which can be the start of your own question, and other devices on
          the same Apple account may show it too. See{' '}
          <Link href="/privacy/apps#chat-notifications">what the record holds</Link>.
        </li>
      </ul>
      <p>
        You’ll also get a notification when a background turn pauses to wait for command approval
        (naming the writing and the provider, never the command). Turn off{' '}
        <strong>Show the start of the reply</strong> to keep reply previews out of Notification
        Center. On the Mac, that also keeps the reply’s words out of the iCloud record, but not the
        chat’s title or an error message. The Mac’s switch can be changed only while{' '}
        <strong>Notify when a chat finishes a turn</strong> is on there, but it applies to the record
        either way. To stop the records, turn off{' '}
        <strong>Allow chats from paired devices</strong> on the Mac.
      </p>

      <h2>Privacy</h2>
      <p>
        Apple Intelligence processes plan descriptions on-device. Mac chats and writing agents send
        messages and retrieved module excerpts directly to your chosen provider (OpenAI, Anthropic,
        Google or your OpenCode backend) under that provider’s terms. With AI features on, Lamp also
        runs the provider tools you’ve installed to check that they’re signed in, their version and,
        for some, how much of your plan is used. Lamp adds nothing you’ve written or read to those checks. Paired
        iPhones and iPads talk to your Mac over your local network or Tailscale, and the Mac uses your
        own iCloud account to notify them. Content read by
        connected external apps goes to their respective providers.
      </p>
      <p>
        Lamp Bible does not proxy these requests or receive your conversations. See the{' '}
        <Link href="/privacy/apps">app privacy declaration</Link>.
      </p>
    </DocPage>
  )
}
