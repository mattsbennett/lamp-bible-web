import type { ReactNode, SVGProps } from 'react'

export type IconComponent = (props: SVGProps<SVGSVGElement>) => ReactNode

/** One stroke style for every icon, so they read as a set at 20–24px. */
function Icon({ children, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

export const ReaderIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z" />
    <path d="M12 6.5v13" />
  </Icon>
)

export const PanelIcon: IconComponent = (p) => (
  <Icon {...p}>
    <rect x="3" y="4.5" width="18" height="15" rx="2" />
    <path d="M14 4.5v15M16.5 8.5h2M16.5 11.5h2M16.5 14.5h2" />
  </Icon>
)

export const PlanIcon: IconComponent = (p) => (
  <Icon {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    <path d="m9 14.5 2 2 4-4" />
  </Icon>
)

export const HighlightIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="m14 4.5 5.5 5.5-8 8H6v-5.5z" />
    <path d="m12 6.5 5.5 5.5M4 21h9" />
  </Icon>
)

export const NoteIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M6 3h8.5L19 7.5V21H6z" />
    <path d="M14 3v5h5M9 12.5h7M9 16h4.5" />
  </Icon>
)

export const PenIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M19.5 4.5c-5.5 0-10.5 3.5-12 9.5L6 20l6-1.5c6-1.5 7.5-8 7.5-14z" />
    <path d="M6 20l7.5-7.5" />
  </Icon>
)

export const SearchIcon: IconComponent = (p) => (
  <Icon {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </Icon>
)

export const SyncIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M19.5 12a7.5 7.5 0 0 1-13 5.1M4.5 12a7.5 7.5 0 0 1 13-5.1" />
    <path d="M17.5 3v4h-4M6.5 21v-4h4" />
  </Icon>
)

export const AgentIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M11 3.5 12.6 8l4.4 1.6-4.4 1.6L11 15.5l-1.6-4.3L5 9.6 9.4 8z" />
    <path d="m18 14.5.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
  </Icon>
)

export const SlidesIcon: IconComponent = (p) => (
  <Icon {...p}>
    <rect x="3" y="4" width="18" height="12.5" rx="1.5" />
    <path d="M12 16.5V20M8.5 20h7" />
    <path d="m10.5 8 4 2.25-4 2.25z" />
  </Icon>
)

export const ModuleIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z" />
    <path d="M4 7.5 12 12l8-4.5M12 12v9" />
  </Icon>
)

export const WindowsIcon: IconComponent = (p) => (
  <Icon {...p}>
    <rect x="7" y="3.5" width="14" height="11" rx="1.5" />
    <path d="M17 17.5V19a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 3 19v-8a1.5 1.5 0 0 1 1.5-1.5H7" />
  </Icon>
)

export const ChatIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M4.5 5h15a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1H10L5.5 20v-3.5h-1a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
  </Icon>
)

export const TerminalIcon: IconComponent = (p) => (
  <Icon {...p}>
    <rect x="3" y="4.5" width="18" height="15" rx="2" />
    <path d="m7 9.5 3 2.5-3 2.5M12.5 15h4.5" />
  </Icon>
)

export const FolderIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M3.5 6.5a1 1 0 0 1 1-1H9l2 2h8.5a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z" />
  </Icon>
)

export const SkillIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M9.5 6.5h11M9.5 12h11M9.5 17.5h11" />
    <path d="m3.5 6.5 1 1 2-2M3.5 12l1 1 2-2M3.5 17.5l1 1 2-2" />
  </Icon>
)

export const HistoryIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M4 12a8 8 0 1 0 2.4-5.7" />
    <path d="M4 4.5V8h3.5M12 8v4.5l3 2" />
  </Icon>
)

export const FootnoteIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M3.5 18.5 8 7l4.5 11.5M5.3 14h5.4" />
    <path d="M16 5.5h2v6.5M16 12h4" />
  </Icon>
)

export const TableIcon: IconComponent = (p) => (
  <Icon {...p}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="1.5" />
    <path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15" />
  </Icon>
)

export const MicIcon: IconComponent = (p) => (
  <Icon {...p}>
    <rect x="9" y="3.5" width="6" height="11" rx="3" />
    <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
  </Icon>
)

export const FullScreenIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M4 8.5v-4h4M16 4.5h4v4M20 15.5v4h-4M8 19.5H4v-4" />
  </Icon>
)

export const RemoteIcon: IconComponent = (p) => (
  <Icon {...p}>
    <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
    <path d="M11 18.5h2" />
  </Icon>
)

export const AnalysisIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M3.5 20h17" />
    <path d="M7 16.5v-4M11 16.5V5.5M15 16.5V9M19 16.5V14" />
  </Icon>
)

export const RenderingIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M3.5 5.5h8M7.5 3.5v2M5 5.5c.6 3 2.6 5.4 5.5 7M10 5.5c-.6 3-2.6 5.4-5.5 7" />
    <path d="m12.5 20.5 4-9 4 9M14 17h5" />
  </Icon>
)

export const ShareIcon: IconComponent = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="3.5" />
    <path d="M12 3.5v5M19.4 16.2l-4.4-2.4" />
  </Icon>
)

export const CompanionIcon: IconComponent = (p) => (
  <Icon {...p}>
    <circle cx="9" cy="12" r="5.5" />
    <circle cx="15" cy="12" r="5.5" />
  </Icon>
)

export const FormsIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M3.5 7h9M3.5 12h6M3.5 17h8" />
    <path d="M15 9.5h3.2l2.3 2.5-2.3 2.5H15a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1z" />
  </Icon>
)

/** A scroll, for the Greek Old Testament. */
export const SeptuagintIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M8.5 4.5h9a2 2 0 0 1 0 4H16" />
    <path d="M8.5 4.5a2 2 0 0 0-2 2v9" />
    <path d="M16 6.5v11a2 2 0 0 1-2 2H5.5a2 2 0 0 1 0-4H14" />
    <path d="M9.5 9h3.5M9.5 12.5h3.5" />
  </Icon>
)

export const CompassIcon: IconComponent = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="m15.5 8.5-2 5-5 2 2-5z" />
  </Icon>
)

export const BooksIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M4.5 4.5h3.5v15H4.5zM8 6.5h3.5v13H8z" />
    <path d="m13.2 6.9 3.4-.9 3.4 12.6-3.4.9z" />
  </Icon>
)

export const PackageIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M12 3.5 19.5 7.5v9L12 20.5 4.5 16.5v-9z" />
    <path d="M4.5 7.5 12 11.5l7.5-4M12 11.5v9" />
  </Icon>
)

export const DownloadIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M12 4v10.5M7.5 10l4.5 4.5 4.5-4.5" />
    <path d="M4.5 15.5v3a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-3" />
  </Icon>
)

export const ExportIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M12 14.5V4M7.5 8.5 12 4l4.5 4.5" />
    <path d="M8.5 11.5H6a1.5 1.5 0 0 0-1.5 1.5v5.5A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5V13a1.5 1.5 0 0 0-1.5-1.5h-2.5" />
  </Icon>
)

export const QuestionIcon: IconComponent = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6" />
    <path d="M12 16.9h.01" strokeWidth={2.4} />
  </Icon>
)

export const VersesIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M9 6.5h11M9 12h11M9 17.5h7" />
    <path d="M4.5 6.5h.01M4.5 12h.01M4.5 17.5h.01" strokeWidth={2.4} />
  </Icon>
)

export const PlugIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M9 3v4.5M15 3v4.5" />
    <path d="M6.5 7.5h11V11a5.5 5.5 0 0 1-11 0z" />
    <path d="M12 16.5V21" />
  </Icon>
)

/** The provider symbols match the ones the Mac app's AI settings show beside each provider. */
export const CodeIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="m8.5 7.5-5 4.5 5 4.5M15.5 7.5l5 4.5-5 4.5" />
  </Icon>
)

export const AtomIcon: IconComponent = (p) => (
  <Icon {...p}>
    <ellipse cx="12" cy="12" rx="9" ry="3.6" />
    <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
    <path d="M12 12h.01" strokeWidth={2.6} />
  </Icon>
)

/** A phone with a spark: a model that runs on the device. */
export const OnDeviceIcon: IconComponent = (p) => (
  <Icon {...p}>
    <rect x="5.5" y="2.5" width="11" height="19" rx="2.5" />
    <path d="m11 9 .9 2.1 2.1.9-2.1.9L11 15l-.9-2.1L8 12l2.1-.9z" />
    <path d="M18.5 4.5v3M17 6h3" />
  </Icon>
)

export const CheckIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Icon>
)

/** A phone in front of a laptop: an iPhone or iPad paired with the Mac. */
export const PairedIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M12.5 16.5H3.5l-1 2.5h10M4.5 16.5v-10a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v1" />
    <rect x="15" y="9.5" width="6.5" height="11" rx="1.5" />
    <path d="M17.5 18h1.5" />
  </Icon>
)

export const SlidersIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1" />
    <circle cx="15" cy="7" r="2" />
    <circle cx="9" cy="12" r="2" />
    <circle cx="17" cy="17" r="2" />
  </Icon>
)

export const BellIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" />
    <path d="M10 20.5a2 2 0 0 0 4 0" />
  </Icon>
)

/** Wi-Fi's arcs: the network the phone and Mac share. */
export const NetworkIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M3 9.5a13 13 0 0 1 18 0M6 13a8 8 0 0 1 12 0M9 16.5a3.5 3.5 0 0 1 6 0" />
    <path d="M12 19.5h.01" strokeWidth={2.4} />
  </Icon>
)

/** A price tag: the app costs nothing. */
export const TagIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-6.6 6.6a1.5 1.5 0 0 1-2.1 0z" />
    <circle cx="8" cy="8" r="1.4" />
  </Icon>
)

/** Wi-Fi struck through: reading needs no connection. */
export const OfflineIcon: IconComponent = (p) => (
  <Icon {...p}>
    <path d="M3 9.5a13 13 0 0 1 18 0M6 13a8 8 0 0 1 12 0M9 16.5a3.5 3.5 0 0 1 6 0" />
    <path d="M12 19.5h.01" strokeWidth={2.4} />
    <path d="M4 4l16 16" />
  </Icon>
)

/** A person struck through: no account to make. */
export const NoAccountIcon: IconComponent = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20a7 7 0 0 1 14 0" />
    <path d="M4 4l16 16" />
  </Icon>
)

/** An iPhone. */
export const PhoneIcon: IconComponent = (p) => (
  <Icon {...p}>
    <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
    <path d="M10.5 5h3" />
  </Icon>
)

/** A MacBook. */
export const LaptopIcon: IconComponent = (p) => (
  <Icon {...p}>
    <rect x="4" y="4.5" width="16" height="11" rx="1.5" />
    <path d="M2 18.5h20" />
  </Icon>
)
