/**
 * Approximations of the SF Symbols the apps use, for the homepage
 * illustrations. SF Symbols can't be shipped on the web, so these are drawn to
 * the same shapes at the same weight; each is named for the symbol it stands in
 * for.
 */
import type { ReactNode, SVGProps } from 'react'

type P = SVGProps<SVGSVGElement>

function S({ children, solid = false, ...props }: Omit<P, 'fill'> & { solid?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={solid ? 'currentColor' : 'none'}
      stroke={solid ? 'none' : 'currentColor'}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

export const sf: Record<string, (p: P) => ReactNode> = {
  arrowBackward: (p) => <S {...p}><path d="M19 12H5M11 5.5 4.5 12l6.5 6.5" /></S>,
  ellipsis: (p) => (
    <S solid {...p}>
      <circle cx="5.5" cy="12" r="1.9" />
      <circle cx="12" cy="12" r="1.9" />
      <circle cx="18.5" cy="12" r="1.9" />
    </S>
  ),
  chevronUpDown: (p) => <S {...p}><path d="m8 9.5 4-4 4 4M8 14.5l4 4 4-4" /></S>,
  chevronLeft: (p) => <S {...p}><path d="M15 4.5 7.5 12l7.5 7.5" /></S>,
  chevronRight: (p) => <S {...p}><path d="m9 4.5 7.5 7.5L9 19.5" /></S>,
  chevronDown: (p) => <S {...p}><path d="m5.5 9 6.5 6.5L18.5 9" /></S>,
  calendar: (p) => (
    <S {...p}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </S>
  ),
  plusCircleFill: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      <path d="M12 7.5v9M7.5 12h9" stroke="var(--sys-on-tint, #fff)" />
    </S>
  ),
  arrowUpCircleFill: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      <path d="M12 16.8V7.6M7.9 11.6 12 7.5l4.1 4.1" stroke="var(--sys-on-tint, #fff)" strokeWidth={2.2} />
    </S>
  ),
  stopCircleFill: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      <rect x="8.6" y="8.6" width="6.8" height="6.8" rx="1.2" fill="var(--sys-on-tint, #fff)" stroke="none" />
    </S>
  ),
  checkmarkCircle: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="9.5" strokeWidth={1.8} />
      <path d="m8 12.3 2.8 2.8 5.4-5.8" strokeWidth={1.8} />
    </S>
  ),
  checkmarkCircleFill: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      <path d="m7.5 12.3 3 3 6-6.3" stroke="var(--sys-on-tint, #fff)" strokeWidth={2.4} />
    </S>
  ),
  mappinCircleFill: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      <circle cx="12" cy="9.2" r="3.7" fill="var(--sys-on-tint, #fff)" stroke="none" />
      <path d="M12 12.5v6" stroke="var(--sys-on-tint, #fff)" strokeWidth={1.6} />
    </S>
  ),
  circle: (p) => <S {...p}><circle cx="12" cy="12" r="9.5" strokeWidth={1.8} /></S>,
  bookFill: (p) => (
    <S solid {...p}>
      <path d="M11.3 7.2C9.2 5.2 6.3 4.2 2.5 4v14c3.8.2 6.7 1.1 8.8 3zM12.7 7.2c2.1-2 5-3 8.8-3.2v14c-3.8.2-6.7 1.1-8.8 3z" />
    </S>
  ),
  bookClosed: (p) => (
    <S {...p}>
      <path d="M6 3.5h12v17H6.5A2.5 2.5 0 0 1 4 18V6a2.5 2.5 0 0 1 2-2.5zM4 18a2.5 2.5 0 0 1 2.5-2.5H18" />
    </S>
  ),
  book: (p) => (
    <S {...p}>
      <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5v13" />
    </S>
  ),
  magnifyingglass: (p) => (
    <S {...p}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </S>
  ),
  booksVerticalFill: (p) => (
    <S solid {...p}>
      <rect x="3" y="4" width="4.5" height="16" rx="1" />
      <rect x="9" y="4" width="4.5" height="16" rx="1" />
      <path d="m15.2 5.3 3.9-1 4 15.5-3.9 1z" />
    </S>
  ),
  pencilLine: (p) => <S {...p}><path d="M3.5 20.5h7M15 4.5l4.5 4.5L9 19.5H4.5V15z" /></S>,
  gear: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
    </S>
  ),
  highlighter: (p) => <S {...p}><path d="m14 4 6 6-8.5 8.5h-6v-6zM11.5 6.5l6 6M3 21h9" /></S>,
  underline: (p) => <S {...p}><path d="M7 4v7a5 5 0 0 0 10 0V4M5 20.5h14" /></S>,
  underlineDashed: (p) => (
    <S {...p}>
      <path d="M7 4v7a5 5 0 0 0 10 0V4" />
      <path d="M5 20.5h14" strokeDasharray="3.5 2.5" strokeLinecap="butt" />
    </S>
  ),
  underlineDotted: (p) => (
    <S {...p}>
      <path d="M7 4v7a5 5 0 0 0 10 0V4" />
      <path d="M5 20.5h14" strokeDasharray="0.1 3.5" strokeWidth={2.6} />
    </S>
  ),
  number: (p) => <S {...p}><path d="M5 9h15M4 15h15M10.5 3 8.5 21M15.5 3l-2 18" /></S>,
  xmarkCircleFill: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
      <path d="m8.5 8.5 7 7M15.5 8.5l-7 7" stroke="var(--sys-bg2, #fff)" />
    </S>
  ),
  checkmarkIcloudFill: (p) => (
    <S {...p}>
      <path
        d="M7 19.5a5 5 0 0 1-.6-10A6.5 6.5 0 0 1 19 8.6a5.5 5.5 0 0 1-1 10.9z"
        fill="currentColor"
        stroke="none"
      />
      <path d="m9 14 2.2 2.2 4-4.4" stroke="var(--sys-bg, #fff)" strokeWidth={2.2} />
    </S>
  ),
  circlepath: (p) => (
    <S {...p}>
      <path d="M4.5 12a7.5 7.5 0 0 1 13-5M19.5 12a7.5 7.5 0 0 1-13 5" />
      <path d="M17.5 3v4h-4M6.5 21v-4h4" />
    </S>
  ),
  squareAndArrowUp: (p) => <S {...p}><path d="M12 3.5v11M8 7.5l4-4 4 4M7.5 10.5H6v10h12v-10h-1.5" /></S>,
  eye: (p) => (
    <S {...p}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
    </S>
  ),
  eyeSlashFill: (p) => (
    <S {...p}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" fill="currentColor" stroke="none" />
      <path d="M4 3.5 20 20.5" strokeWidth={2.4} />
    </S>
  ),
  xmark: (p) => <S {...p}><path d="m6 6 12 12M18 6 6 18" /></S>,
  infoCircle: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 11v6M12 7.5v.2" />
    </S>
  ),
  sparkles: (p) => (
    <S {...p}>
      <path d="M10 3.5 11.6 8l4.4 1.6-4.4 1.6L10 15.5l-1.6-4.3L4 9.6 8.4 8z" />
      <path d="m18 14 .9 2.1 2.1.9-2.1.9L18 20l-.9-2.1L15 17l2.1-.9z" />
    </S>
  ),
  clockArrow: (p) => (
    <S {...p}>
      <path d="M4 12a8 8 0 1 0 2.4-5.7" />
      <path d="M4 4.5V8h3.5M12 8v4.5l3 2" />
    </S>
  ),
  docText: (p) => (
    <S {...p}>
      <path d="M6 3h8.5L19 7.5V21H6z" />
      <path d="M14 3v5h5M9 12.5h7M9 16h5" />
    </S>
  ),
  doc: (p) => <S {...p}><path d="M6 3h8.5L19 7.5V21H6zM14 3v5h5" /></S>,
  paperclip: (p) => (
    <S {...p}>
      <path d="M20 11.5 12 19.5a5 5 0 0 1-7-7l8.5-8.5a3.3 3.3 0 0 1 4.7 4.7L9.5 17.4a1.7 1.7 0 0 1-2.4-2.4l7.4-7.4" />
    </S>
  ),
  wandStars: (p) => (
    <S {...p}>
      <path d="M4 20 14.5 9.5M12.5 7.5l4 4" />
      <path d="M18 3v3M16.5 4.5h3M20 9.5v2M19 10.5h2M9 3.5v2M8 4.5h2" />
    </S>
  ),
  folder: (p) => <S {...p}><path d="M3 6.5a1.5 1.5 0 0 1 1.5-1.5H9l2 2h8.5A1.5 1.5 0 0 1 21 8.5V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z" /></S>,
  arrowUp: (p) => <S {...p}><path d="M12 19V5.5M6 11l6-6 6 6" /></S>,
  lockFill: (p) => (
    <S {...p}>
      <rect x="5" y="10.5" width="14" height="10" rx="2" fill="currentColor" stroke="none" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    </S>
  ),
  playFill: (p) => <S solid {...p}><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z" /></S>,
  uturnBackward: (p) => <S {...p}><path d="M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11" /></S>,
  uturnForward: (p) => <S {...p}><path d="m15 14 5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13" /></S>,
  bubbles: (p) => (
    <S {...p}>
      <path d="M3.5 4.5h11a1 1 0 0 1 1 1v6.5a1 1 0 0 1-1 1H8.5L5 16v-3H3.5a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1z" />
      <path d="M18.5 8.5h2a1 1 0 0 1 1 1V16a1 1 0 0 1-1 1H19v3l-3.5-3h-5" />
    </S>
  ),
  /** plus.bubble: New Chat. */
  plusBubble: (p) => (
    <S {...p}>
      <path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7.5L7 20.5V17H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
      <path d="M12 7.3v6.4M8.8 10.5h6.4" />
    </S>
  ),
  /** bubble.left.and.text.bubble.right: the writing's Ask the Assistant. */
  bubblesText: (p) => (
    <S {...p}>
      {/* The plain bubble behind, at the left, showing only where the other leaves it. */}
      <path d="M14.5 7.5V4.5a1 1 0 0 0-1-1h-10a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1H5V14l2.5-2.5" />
      {/* The bubble with the text, in front, at the right. */}
      <path d="M9.5 9h11a1 1 0 0 1 1 1v6.5a1 1 0 0 1-1 1H19V20l-3-2.5H9.5a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1z" />
      <path d="M11.5 12h7M11.5 14.5h4.5" />
    </S>
  ),
  terminal: (p) => (
    <S {...p}>
      <rect x="2.5" y="4" width="19" height="16" rx="2.5" />
      <path d="m6.5 9 3 3-3 3M11.5 15.5h5" />
    </S>
  ),
  mic: (p) => (
    <S {...p}>
      <rect x="9" y="3" width="6" height="11.5" rx="3" />
      <path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3" />
    </S>
  ),
  noteText: (p) => (
    <S {...p}>
      <rect x="4" y="3.5" width="16" height="17" rx="2.5" />
      <path d="M8 8.5h8M8 12h8M8 15.5h5" />
    </S>
  ),
  photoBadgePlus: (p) => (
    <S {...p}>
      <path d="M14 4.5H5A1.5 1.5 0 0 0 3.5 6v12A1.5 1.5 0 0 0 5 19.5h14a1.5 1.5 0 0 0 1.5-1.5v-7" />
      <path d="m3.5 16.5 5-5 4.5 4.5 2.5-2.5 5 5M19 2.5v6M16 5.5h6" />
    </S>
  ),
  listBullet: (p) => (
    <S {...p}>
      <path d="M9.5 6.5h11M9.5 12h11M9.5 17.5h11" />
      <circle cx="4.5" cy="6.5" r="1.2" fill="currentColor" />
      <circle cx="4.5" cy="12" r="1.2" fill="currentColor" />
      <circle cx="4.5" cy="17.5" r="1.2" fill="currentColor" />
    </S>
  ),
  listNumber: (p) => (
    <S {...p}>
      <path d="M10 6.5h10.5M10 12h10.5M10 17.5h10.5" />
      <path d="M4 5l1.5-1v5M3.5 14h3l-3 4h3" strokeWidth={1.6} />
    </S>
  ),
  textQuote: (p) => <S {...p}><path d="M4 6h16M8 10.5h12M8 15h12M4 19.5h16M4 10.5v4.5" /></S>,
  tablecells: (p) => (
    <S {...p}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M3.5 14.5h17M9.5 4.5v15M15 4.5v15" />
    </S>
  ),
  minusCircle: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M8 12h8" />
    </S>
  ),
  slideDeck: (p) => (
    <S {...p}>
      <rect x="3" y="6" width="15" height="11" rx="2" />
      <path d="M6 3.5h13a2 2 0 0 1 2 2V14" />
      <path d="m9.5 9.5 3.5 2-3.5 2z" fill="currentColor" />
    </S>
  ),
  save: (p) => (
    <S {...p}>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M8 4v5h8V4M8 20v-6h8v6" />
    </S>
  ),
  plus: (p) => <S {...p}><path d="M12 5v14M5 12h14" /></S>,
  arrowDown: (p) => <S {...p}><path d="M12 5v13.5M6 13l6 6 6-6" /></S>,
  checkmark: (p) => <S {...p}><path d="m4.5 12.5 5 5 10-11" /></S>,
  chartBarXaxis: (p) => (
    <S {...p}>
      <path d="M3.5 20.5h17M6.5 17v-5M11 17V7M15.5 17v-7M20 17v-3" />
    </S>
  ),
  squareAndArrowDown: (p) => <S {...p}><path d="M12 3v11M8 10l4 4 4-4M7.5 7.5H6v13h12v-13h-1.5" /></S>,
  docOnDoc: (p) => (
    <S {...p}>
      <rect x="8" y="7.5" width="12" height="14" rx="2" />
      <path d="M16 7.5V4.5a1.5 1.5 0 0 0-1.5-1.5h-9A1.5 1.5 0 0 0 4 4.5v12A1.5 1.5 0 0 0 5.5 18H8" />
    </S>
  ),
  shippingbox: (p) => (
    <S {...p}>
      <path d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7z" />
      <path d="M3.5 7 12 11.5 20.5 7M12 11.5v10M7.8 4.8l8.4 4.5" />
    </S>
  ),
  squareAndPencil: (p) => (
    <S {...p}>
      <path d="M11 4.5H5.5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V13" />
      <path d="M18 3l3 3-8.5 8.5H9.5v-3z" />
    </S>
  ),
  arrowDownCircle: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 7v9.5M8 12.5l4 4 4-4" />
    </S>
  ),
  chevronUp: (p) => <S {...p}><path d="m5.5 15 6.5-6.5 6.5 6.5" /></S>,
  link: (p) => (
    <S {...p}>
      <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2" />
      <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2" />
    </S>
  ),
  plusCircle: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M12 7.5v9M7.5 12h9" />
    </S>
  ),
  sliderHorizontal3: (p) => (
    <S {...p}>
      <path d="M3.5 6h17M3.5 12h17M3.5 18h17" strokeWidth={1.6} />
      <circle cx="15" cy="6" r="2.2" fill="currentColor" />
      <circle cx="8" cy="12" r="2.2" fill="currentColor" />
      <circle cx="13" cy="18" r="2.2" fill="currentColor" />
    </S>
  ),
  playRectangleOnRectangle: (p) => (
    <S {...p}>
      <rect x="6.5" y="7" width="15" height="12.5" rx="2.5" />
      <path d="M3 15V6a2.5 2.5 0 0 1 2.5-2.5H17" />
      <path d="m12 10.5 4.5 2.75L12 16z" fill="currentColor" />
    </S>
  ),
  rectangleOnRectangle: (p) => (
    <S {...p}>
      <rect x="7" y="7.5" width="14" height="11" rx="2.5" />
      <path d="M3.5 14.5V6A2.5 2.5 0 0 1 6 3.5h11" />
    </S>
  ),
  personFill: (p) => (
    <S solid {...p}>
      <circle cx="12" cy="7.5" r="4" />
      <path d="M4 20.5c0-4.4 3.6-7 8-7s8 2.6 8 7z" />
    </S>
  ),
  pencil: (p) => <S {...p}><path d="M16.5 3.5l4 4L8 20H4v-4zM13.5 6.5l4 4" /></S>,
  checkmarkIcloud: (p) => (
    <S {...p}>
      <path d="M7 18.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.5 1.5 3.75 3.75 0 0 1-.4 7.5z" />
      <path d="m9.5 13.5 2 2 3.5-3.5" />
    </S>
  ),
  eyeSlash: (p) => (
    <S {...p}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="3" />
      <path d="M4 3.5l16 17" />
    </S>
  ),
  highlighterSlash: (p) => (
    <S {...p}>
      <path d="m14.5 4.5 5 5-7.5 7.5H7v-5z" />
      <path d="M4 20.5h8M3.5 3.5l17 17" />
    </S>
  ),
  panelBottom: (p) => (
    <S {...p}>
      <rect x="5" y="2.5" width="14" height="19" rx="3" />
      <path d="M5 13h14v5.5a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="currentColor" />
    </S>
  ),
  characterBookClosedFill: (p) => (
    <S solid {...p}>
      <path d="M6.5 2.5h11a2 2 0 0 1 2 2v13H7a1.5 1.5 0 0 0 0 3h12.5V22H7a3.5 3.5 0 0 1-3.5-3.5v-13a3 3 0 0 1 3-3zm4.2 4-2.7 8h1.6l.6-1.9h2.6l.6 1.9H15l-2.7-8zm.8 1.9.9 2.9H10.6z" />
    </S>
  ),
  handPointUpLeft: (p) => (
    <S {...p}>
      <path d="M8 11V4.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V10m0-.5a1.5 1.5 0 0 1 3 0v1.5m0-.5a1.5 1.5 0 0 1 3 0v4.5a6.5 6.5 0 0 1-6.5 6.5h-1a6.5 6.5 0 0 1-5.5-3l-2.6-4.3a1.5 1.5 0 0 1 2.5-1.6L8 13.5" />
    </S>
  ),
  rectangleStack: (p) => (
    <S {...p}>
      <rect x="3.5" y="9" width="17" height="11.5" rx="2.5" />
      <path d="M6 6h12M8.5 3h7" />
    </S>
  ),
  qrcode: (p) => (
    <S {...p}>
      <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1" />
      <rect x="14" y="3.5" width="6.5" height="6.5" rx="1" />
      <rect x="3.5" y="14" width="6.5" height="6.5" rx="1" />
      <path d="M14 14h2.5v2.5H14zM18.5 18.5h2M20.5 14v2M14 20.5h2.5" />
    </S>
  ),
  sidebarLeft: (p) => (
    <S {...p}>
      <rect x="2.5" y="4" width="19" height="16" rx="3" />
      <path d="M9.5 4v16M5 8h2M5 11h2" />
    </S>
  ),
  decreaseIndent: (p) => <S {...p}><path d="M10 6h10M10 10h10M10 14h10M4 18h16M7 8.5 4 11l3 2.5" /></S>,
  increaseIndent: (p) => <S {...p}><path d="M10 6h10M10 10h10M10 14h10M4 18h16M4 8.5 7 11l-3 2.5" /></S>,
  minus: (p) => <S {...p}><path d="M4.5 12h15" /></S>,
  textBadgePlus: (p) => (
    <S {...p}>
      <path d="M3.5 6h10M3.5 11h10M3.5 16h7" />
      <path d="M18 13v7M14.5 16.5h7" />
    </S>
  ),
  personCropRectangle: (p) => (
    <S {...p}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
      <circle cx="12" cy="10.5" r="2.5" />
      <path d="M7.5 17c.8-2 2.5-3 4.5-3s3.7 1 4.5 3" />
    </S>
  ),
  tag: (p) => (
    <S {...p}>
      <path d="M3.5 4.5v6.3a2 2 0 0 0 .6 1.4l8 8a2 2 0 0 0 2.8 0l5.8-5.8a2 2 0 0 0 0-2.8l-8-8a2 2 0 0 0-1.4-.6H4.5a1 1 0 0 0-1 1z" />
      <circle cx="8" cy="8" r="1.2" />
    </S>
  ),
  noteTextBadgePlus: (p) => (
    <S {...p}>
      <path d="M13 20.5H6.5A2.5 2.5 0 0 1 4 18V6a2.5 2.5 0 0 1 2.5-2.5h11A2.5 2.5 0 0 1 20 6v6" />
      <path d="M8 8.5h8M8 12h6M18 15v6M15 18h6" />
    </S>
  ),
  quoteOpening: (p) => (
    <S {...p} solid>
      <path d="M10 6.5C6.5 7.5 4 10.4 4 14.5c0 2.2 1.4 3.5 3.2 3.5 1.7 0 3-1.3 3-3s-1.2-2.8-2.8-2.8c-.3 0-.6 0-.8.1.4-1.8 1.8-3.3 3.6-4z" />
      <path d="M19.5 6.5c-3.5 1-6 3.9-6 8 0 2.2 1.4 3.5 3.2 3.5 1.7 0 3-1.3 3-3s-1.2-2.8-2.8-2.8c-.3 0-.6 0-.8.1.4-1.8 1.8-3.3 3.6-4z" />
    </S>
  ),
  ellipsisCircle: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="7.8" cy="12" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.25" fill="currentColor" stroke="none" />
      <circle cx="16.2" cy="12" r="1.25" fill="currentColor" stroke="none" />
    </S>
  ),
  trash: (p) => (
    <S {...p}>
      <path d="M4 6.5h16M9.5 6.5V4.5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v2" />
      <path d="M6 6.5l.9 12.6a1.5 1.5 0 0 0 1.5 1.4h7.2a1.5 1.5 0 0 0 1.5-1.4L18 6.5M10 10.5v6M14 10.5v6" />
    </S>
  ),
  questionmarkBubble: (p) => (
    <S {...p}>
      <path d="M12 3.5c4.7 0 8.5 3.1 8.5 7s-3.8 7-8.5 7c-.9 0-1.8-.1-2.6-.3L5 19.5l1.1-3.6C4.5 14.6 3.5 12.7 3.5 10.5c0-3.9 3.8-7 8.5-7z" />
      <path d="M10 8.6a2.1 2.1 0 1 1 2.8 2c-.5.2-.8.6-.8 1.1v.4M12 14.4h.01" />
    </S>
  ),
  lockShield: (p) => (
    <S {...p}>
      <path d="M12 2.8 4.5 5.6v5.6c0 4.6 3.1 8.4 7.5 10 4.4-1.6 7.5-5.4 7.5-10V5.6Z" />
      <rect x="8.9" y="11.2" width="6.2" height="4.8" rx="1" fill="currentColor" stroke="none" />
      <path d="M10.2 11.2V9.8a1.8 1.8 0 0 1 3.6 0v1.4" strokeWidth={1.6} />
    </S>
  ),
  exclamationShieldFill: (p) => (
    <S {...p}>
      <path d="M12 2.8 4.5 5.6v5.6c0 4.6 3.1 8.4 7.5 10 4.4-1.6 7.5-5.4 7.5-10V5.6Z" fill="currentColor" stroke="none" />
      <path d="M12 8v5M12 16.4h.01" stroke="var(--sys-on-tint, #fff)" />
    </S>
  ),
  docTextMagnifyingglass: (p) => (
    <S {...p}>
      <path d="M13 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v3" />
      <path d="M8.5 9h4M8.5 12.5h2.5" />
      <circle cx="16" cy="16.5" r="2.8" />
      <path d="m18 18.6 2.4 2.4" />
    </S>
  ),
  photo: (p) => (
    <S {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 16.5 5-5 4 4 2.5-2.5 5.5 5" />
      <circle cx="15.5" cy="9.5" r="1.4" fill="currentColor" stroke="none" />
    </S>
  ),
  playRectangle: (p) => (
    <S {...p}>
      <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
      <path d="M10 9.2v5.6l4.6-2.8Z" fill="currentColor" strokeWidth={1.4} />
    </S>
  ),
  xmarkCircle: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="m9 9 6 6M15 9l-6 6" />
    </S>
  ),
  handRaisedFill: (p) => (
    <S solid {...p}>
      <path d="M8.2 4.6a1.4 1.4 0 0 1 2.8 0V11h.6V3.4a1.4 1.4 0 0 1 2.8 0V11h.6V5a1.4 1.4 0 0 1 2.8 0v8.6c0 4.3-2.6 7.4-6.6 7.4-2.6 0-4.3-1.1-5.6-3.3L3.4 13.4a1.35 1.35 0 0 1 2.3-1.4l2.5 3.2Z" />
    </S>
  ),
  stopCircle: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="9" />
      <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" stroke="none" />
    </S>
  ),
  clock: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </S>
  ),
  pin: (p) => (
    <S {...p}>
      <path d="M9 3.5h6M10 3.5v6.2L6.8 13.2v1.3h10.4v-1.3L14 9.7V3.5M12 14.5v6.5" />
    </S>
  ),
  linkCircle: (p) => (
    <S {...p}>
      <circle cx="12" cy="12" r="9.5" />
      <path d="M11 13.4a2.6 2.6 0 0 0 3.7 0l1.8-1.8a2.6 2.6 0 0 0-3.7-3.7l-.6.6" strokeWidth={1.7} />
      <path d="M13 10.6a2.6 2.6 0 0 0-3.7 0l-1.8 1.8a2.6 2.6 0 0 0 3.7 3.7l.6-.6" strokeWidth={1.7} />
    </S>
  ),
}

export type SymbolName = keyof typeof sf

/** An SF Symbol stand-in, sized and coloured by its className. */
export function Sym({ name, className }: { name: SymbolName; className?: string }) {
  const Glyph = sf[name]
  return <Glyph className={className} />
}
