# lamp-bible-web

Marketing site and documentation for [Lamp Bible](https://apps.apple.com/us/app/lamp-bible/id6476050185), built with Next.js (App Router) and Tailwind CSS v4.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

```
app/
  page.tsx            Landing page
  sitemap.ts          Lists the pages under app/ by itself, but for the two it names
  opengraph-image.png The picture shown with a link to the site
  privacy/            Privacy policy
  support/            Contact and problem reports, the App Store listing's support page
  docs/               Documentation, one directory per page
    layout.tsx        Sidebar + content shell
components/
  SiteHeader.tsx      Shared header
  SiteFooter.tsx      Shared footer
  docs/DocPage.tsx    Doc page shell, Callout and Table helpers
  docs/DocsSidebar.tsx
lib/
  site.ts             Site metadata and platform availability
  docs-nav.ts         Docs sidebar structure and page ordering
```

### Adding a documentation page

1. Create `app/docs/<slug>/page.tsx` exporting `metadata` and a default component wrapped in `<DocPage>`.
2. Add the page to `docsNav` in `lib/docs-nav.ts`. This entry controls the sidebar, docs index and previous/next links.

Write page content in JSX using headings, paragraphs, lists and code blocks. The `.doc` rules in
`app/globals.css` provide styling. Use `<Table>` for responsive tables. For device-specific
instructions, wrap sections in `<Platform only="ios">` or `<Platform only="mac">`; the device
switch filters them. Set `only` on the navigation entry for pages that cover one platform.

### Theming

Colours are CSS custom properties defined in `app/globals.css`, with a `prefers-color-scheme` block for dark mode. Semantic utilities (`text-muted`, `border-line`, `bg-raised`, …) map onto those variables, so there are no `dark:` variants to keep in sync.

### The link preview picture

`app/opengraph-image.png` (1200×630) is what messages and social media show with a link to any page.
It is a capture of `scripts/preview-picture.tsx`, which uses the site's own drawings. To take it
again, copy that file to `app/zz-picture/page.tsx`, build and start the site, capture
`/zz-picture` in a 1200×630 window at 1× scale in dark mode, and delete the copy. Its words for
screen readers are in `app/opengraph-image.alt.txt`. Both name the Mac beta, so change them when the
Mac app leaves beta.

## Module assets

The site publishes the JSON Schemas, SQLite table definitions and a working sample module of every
type, under `public/modules/`. These are committed, so the build needs neither `lamp-bible-core`
(where the schemas live) nor the private `lamp-bible-modules` repo.

```bash
npm run sync:modules     # copy schemas from a local lamp-bible-core checkout
npm run check:modules    # report drift; exits 1 if the copies are stale
npm run build:samples    # regenerate and verify the sample .lamp modules
```

### Checking module assets

`scripts/sync-module-assets.mjs` copies `Schemas/*.json` out of a local checkout of
`lamp-bible-core` and writes `public/modules/manifest.json`, recording the source commit and a
SHA-256 for every file. `--check` fails if any of these differ:

1. upstream schemas against the recorded hashes,
2. the committed copies against the recorded hashes (catches hand-edits),
3. the converter scripts in the private `lamp-bible-modules` repo, which are hashed but not copied,
   so that a change to how modules are produced upstream flags the prose as needing review.

It looks for core at `../lamp-bible-core` (`LAMP_CORE_REPO` or `--core`) and for the modules repo
at `../lamp-bible-modules` (`LAMP_MODULES_REPO` or `--source`). Without core it prints a note
and exits 0 without checking the schemas. Without the modules repo it still copies the schemas, keeps
the watched hashes already recorded, and says the scripts weren't checked.

Run `npm run check:modules` before a release; run `npm run sync:modules` when it reports changes.

### Sample modules

`scripts/build_sample_modules.py` builds one small `.lamp` of each of the nine module types, plus
the source JSON and the DDL, using only the Python standard library. The documentation uses it
as a reference implementation. Each sample is named
`<module id>.lamp`, as a sync folder names it, and carries the `module_format` row the apps read
the ID from.

The tables and rows it writes are transcribed from the module compiler in `lamp-bible-core`, the
Swift package the apps share. That compiler is the source of truth for the format, over the
converter scripts in `lamp-bible-modules`. The SQLite DDL on `/docs/modules/building` is a condensed
copy of the same definitions.

`scripts/verify_sample_modules.py` decompresses each result, runs `PRAGMA integrity_check`, checks
the `module_format` row against the file name, queries it, and asserts that every annotation,
footnote marker and highlight offset still covers the text it claims. These checks catch
incorrect offsets that SQLite integrity checks cannot detect.

When core's command-line tool is available (`$LAMP_CORE_CLI`, or
`../lamp-bible-core/.build/debug/lamp-module`, built by `swift build` in that repo), the verifier
also checks every sample against the apps' own code:

- `lamp-module inspect` must accept the source JSON;
- `lamp-module build`, given the same JSON, must produce the same tables, columns and rows;
- `lamp-module verify`, which installs the `.lamp` the way the apps do, must report the expected
  type and module ID.

Without the tool it prints a note and skips those checks.

### Platform availability

`lib/site.ts` defines Mac release metadata. Set `macRelease.url` to the hosted build to enable
Mac downloads. Update the version, build number, release date, file size, SHA-256 and Sparkle
signature for each release; the download pages and update feed use these values.

## Deployment

Deployed on Vercel. Pushes to `main` deploy automatically.

### The KJV download

Lamp offers the King James Version as a separate download at `/downloads/kjv/<version>/KJV.lamp`,
and doesn't offer it in the UK, the Isle of Man, Jersey or Guernsey. `proxy.ts` checks the
visitor's country first, on every host, before and after launch: those four get a 451, a country
that can't be determined gets a 403, and any other country gets the file. A version that isn't
there, or any other spelling of the address, gets a 404. `lib/kjv-download.ts` holds the rule. Run
`npm test` after touching it, `proxy.ts` or `next.config.js`. A deployment keeps its own address,
so delete any that went out with a broken check.

**How the file gets there.** The file is never committed. It is kept in a private Vercel Blob
store, and `lib/kjv-releases.json` lists the versions the site serves:

```json
[{ "version": "3.1-1", "bytes": 1234, "sha256": "<64 lower-case hex digits>" }]
```

`scripts/fetch-kjv.mjs` runs before `next build` (npm's `prebuild`). In a production deploy it
fetches `KJV-<version>.lamp` for each entry and puts it under `public/downloads/`. The deploy
fails, and the live site stays as it was, if a file is missing or its size or SHA-256 differs.
Previews and local builds carry no file. A build on Vercel that isn't told which environment it is
for fails. While the list is empty the download isn't offered: nothing is fetched, and the store
isn't needed.

**Setting up the store**, once, in the Vercel dashboard:

1. Open the `lamp-bible-web` project. Under **Environment Variables**, check that **Enable access
   to System Environment Variables** is ticked: it sets the `VERCEL_ENV` the script relies on.
2. Under **Settings › Build and Deployment**, check that the Build Command isn't overridden with
   `next build`, which would skip the script.
3. Open **Storage**, select **Create Database**, then **Blob**, then **Continue**, and set the
   access to **Private**.
4. Keep the name it offers, `lamp-bible-web-blob`. Leave **Add a read-write token env var to this
   connection** unticked and the **Custom Environment Variable Prefix** as it is. Select
   **Create**.
5. Vercel connects the store to Production and Preview. On the store's **Projects** tab, open the
   ⋯ menu next to the project, select **Update Project Connection**, and leave only Production.
   This connection sets `BLOB_STORE_ID`, which the build uses with its own short-lived
   `VERCEL_OIDC_TOKEN`. There is no secret to copy.

**Adding a version**, the first one included:

1. Get its size and SHA-256 with `stat -f %z KJV.lamp` and `shasum -a 256 KJV.lamp`.
2. Name a copy `KJV-<version>.lamp` and upload it to the top level of the store, under **Manage
   Blobs**. Check there that its path is exactly that name.
3. Add an entry to `lib/kjv-releases.json` and push. Always use a new version, never a changed
   file under an old one. Keep the old entries: released apps ask for the version they were built
   with.
4. Check the live site. `curl -IL https://lampbible.com/downloads/kjv/<version>/KJV.lamp` gives a
   200 with the right `content-length` and `cache-control: private, no-store`, and a 451 from a UK
   address. Adding `-H 'x-vercel-ip-country: GB'`, or `US` from the UK, must change neither.
