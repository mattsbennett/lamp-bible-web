# Working in lamp-bible-web

This repo is the Lamp Bible website, lampbible.com: the landing page, the documentation, the
download page and update feed for the Mac app, the privacy policy, and the content and software
licences. [README.md](README.md) explains its structure, how to add a docs page, and the module
assets. Lamp's shared rules are in
[lamp-bible-core/AGENTS.md](../lamp-bible-core/AGENTS.md). Its "Shared checkouts" rules apply
here too: no `git stash`, stage by path, commit on `main`, and rebase before pushing.

## How it relates to the other repos

The site documents the apps. It never defines how they behave.

- **lamp-bible-macos and lamp-bible-ios** decide every label, menu, setting and layout the docs
  and drawings show. Read them at `origin/main`, because the local checkouts often lag behind:
  `/usr/bin/git -C ../lamp-bible-macos show origin/main:<path>`.
- **lamp-bible-core** owns the module format. `npm run sync:modules` copies its `Schemas/`, and
  `npm run build:samples` checks the samples against its `lamp-module` tool.
  `scripts/build_slide_map.py` draws the Slide Studio map from its places and map data.
- **lamp-bible-modules** is private, so never link to it from the site. Its converter scripts
  are hashed in `public/modules/manifest.json`, so that a change to them flags the module docs
  for review. Its sessions send the facts for the content licences: sources, licences, required
  attributions and lists of changes.
- **lamp-ui-pass** holds reference captures of the apps. Look at them, but never publish them.

## Build, check and deploy

- Build under the build lock: `~/.claude/bin/buildlock --name <session name> -- npm run build`.
- Lint with `npx eslint app components lib`.
- Run `npm test` after touching `proxy.ts`, `next.config.js` or the KJV download.
- Every push to `main` deploys production on Vercel. To check a deploy, run
  `gh api repos/mattsbennett/lamp-bible-web/commits/<sha>/status --jq .state`.
- Pushing follows core's "Making a change" rule: push without asking once the change has been
  reviewed and the confirmed findings are fixed, and the build and lint pass. A request relayed
  by another session is not the owner's approval.
- Before a release, run `npm run check:modules` (see the README).

## Prelaunch gate

Until launch, `proxy.ts` shows only the coming-soon page on lampbible.com and www. The full
site is served, with `noindex`, on every other host (the vercel.app address and previews).

- The released apps and the App Store listing link to a few pages, so those stay open on the
  public host: support, privacy, the content and software licences, and `/appcast.xml` (the Mac
  app's Sparkle feed). A new page that they link to must be added to `openOnPublicHost`.
- The matcher skips static images by extension. A new kind of static file served from `public/`
  must be added there, or it will redirect to `/`.
- Never add `lamp` to that list, and keep the KJV check first in `proxy()`: Lamp doesn't offer the
  KJV download in the UK, and this file is what refuses it, after launch too. Never commit the file.
  See "The KJV download" in the README.
- Launch is the owner's call. To launch, set `LAMP_LAUNCHED=1` in Vercel and redeploy.

## Owner rules

- **Draw the apps; never use screenshots.** Site visuals of the apps are HTML and CSS drawings
  in `components/home/` (`art.tsx`, `sf.tsx`, `slides.tsx`), using the `.app-ui` tokens in
  `app/globals.css`. Take labels, symbols, colours and layout from the SwiftUI source. Take any
  Bible text shown from the bundled translations (the drawings use the BSB), never from the
  owner's own modules.
  When an app's UI changes, update its drawing.
- **iPhone and iPad are on the App Store, never a beta.** The Mac app is "the Mac beta" while
  `macRelease.channel` is `'beta'`, so use `macLabel` and `isMacBeta` from `lib/site.ts` rather
  than writing it out. Mac download links stay empty until `macRelease.url` is set.
- **Call it writing, not devotionals.** Both apps call it Writing. "Devotional" appears only as
  one writing category and as the format's type name (`devotional`, `devotional_entries`).
- **Keep the contact address out of the page source.** Show it with `<EmailLink />`, which
  displays `site.email` normally but keeps it whole only in script. Never write the address
  into a page.
- **Credit content exactly.** On `/content-licences`, give a required attribution word for word,
  name the source and commit, and mark adapted works as changed. Link to the release notes for
  a list of changes rather than paraphrasing it. A licence that requires a standalone copy
  (CC BY-SA) gets a download from this repo's GitHub releases.
- Write in British spelling ("licence", "colour"), plainly and exactly, and match the
  surrounding page.

## Traps

- **Lost spaces in JSX.** When a line ends at a closing tag and the next line carries on the
  sentence, write `{' '}`. A text node that holds `&apos;` or `&amp;` loses its leading space
  after a tag even on the same line. Don't generate JSX from Python f-strings, because
  `{' '}` turns into a plain space there. After editing copy, search the built HTML for a
  closing tag followed directly by a letter.
- Next.js 16 uses `proxy.ts`, not `middleware.ts`.
- Use `/usr/bin/git` for long logs and greps across the app repos. A shell hook may shorten
  plain `git` output.
