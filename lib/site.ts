export const site = {
  name: 'Lamp Bible',
  tagline: 'Read, study and write with Lamp Bible.',
  description:
    'A free offline Bible reader with reading plans, notes, writing, highlights, lexicons and cross-references. No account required.',
  url: 'https://lampbible.com',
  appStoreUrl: 'https://apps.apple.com/us/app/lamp-bible/id6476050185',
  /** The iPhone and iPad app's issues, and the site's own. */
  issuesUrl: 'https://github.com/mattsbennett/lamp-bible-ios/issues',
  /** Where the Mac app's Help → Report a Problem goes too. */
  macIssuesUrl: 'https://github.com/mattsbennett/lamp-bible-macos/issues',
  appPrivacyUrl: 'https://lampbible.com/privacy/apps',
  websitePrivacyUrl: 'https://lampbible.com/privacy/website',
  contentLicencesUrl: 'https://lampbible.com/content-licences',
  softwareLicencesUrl: 'https://lampbible.com/software-licences',
  email: 'hello@lampbible.com',
} as const

export type MacRelease = {
  /**
   * 'beta' until the Mac app leaves beta. The site calls it the Mac beta wherever it offers the
   * download; iPhone and iPad are on the App Store and are never framed as a beta.
   */
  channel: 'beta' | 'release'
  /** CFBundleShortVersionString (MARKETING_VERSION). */
  version: string
  /**
   * CFBundleVersion (CURRENT_PROJECT_VERSION). Sparkle compares this, not `version`, to decide
   * whether an update is newer — it must increase with every release.
   */
  build: string
  /** ISO date, e.g. '2026-10-01'. */
  releasedAt: string | null
  /**
   * Where the signed, notarized .dmg is hosted. Null until the first public build — every
   * Mac download link and the update feed stay empty until this is set, though the Mac docs
   * are published either way. The host must serve the file as a download (GitHub Releases
   * does; object storage needs Content-Disposition: attachment).
   */
  url: string | null
  /** Exact byte length of the .dmg; `sign_update` prints it as `length`. */
  lengthBytes: number | null
  /** Sparkle EdDSA signature of the .dmg; `sign_update` prints it as `sparkle:edSignature`. */
  edSignature: string | null
  sha256: string | null
  minimumOS: string
  /** LSMinimumSystemVersion form of `minimumOS`, for the update feed. */
  minimumSystemVersion: string
  architectures: string
}

/**
 * The Mac app runs without the App Sandbox, so it ships as a direct download rather than
 * through the Mac App Store. Publishing a release means updating this object: it drives the
 * download pages and the Sparkle update feed at /appcast.xml.
 */
export const macRelease: MacRelease = {
  channel: 'beta',
  version: '0.1.1',
  build: '3',
  releasedAt: '2026-12-30',
  url: 'https://github.com/mattsbennett/lamp-bible-macos/releases/download/v0.1.1/Lamp-Bible-0.1.1.dmg',
  lengthBytes: 217947801,
  edSignature: 'eHAkc11QkO/2aVvbVGessrG0gggmAk5CTb9BHyGtl0Rp5ut47RFUzyvlQYJIBOtFp0E/P17U2wQoxuvX2DDSCg==',
  sha256: '0848d1f0e8094cf80d25fb8fe6f5cbe8456ab45f865f0a08748dc6c2291bf5fe',
  minimumOS: 'macOS 15 Sequoia or later',
  minimumSystemVersion: '15.0',
  architectures: 'Apple silicon and Intel',
}

/** '184 MB', derived from the exact byte length so the two can't disagree. */
export const macDownloadSize =
  macRelease.lengthBytes === null ? null : `${Math.round(macRelease.lengthBytes / 1_000_000)} MB`

export const downloadPaths = {
  /** Every platform, and the target of the header's Download button. */
  page: '/download',
  /** Starts the Mac download and explains installation. Link here, not to the file. */
  mac: '/download/mac',
  /** Stable permalink that redirects to the current .dmg, for release notes and READMEs. */
  macLatest: '/download/mac/latest',
} as const

export const isMacBeta = macRelease.channel === 'beta'

/** Whether a Mac build is posted to download. */
export const hasMacDownload = macRelease.url !== null

/** How the site names the Mac app where it offers it: "Mac" once it leaves beta. */
export const macLabel = isMacBeta ? 'Mac beta' : 'Mac'
