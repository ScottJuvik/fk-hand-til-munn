"use client"

import { useId } from "react"
import { CoverBox } from "@/components/christmas/santa-hat"

// The player in the front left of the hero photo, dressed as Mrs. Claus:
// a curly white wig with a bun, a red dress with white fur trim, and a
// Hansa Julebrus raised in their fist.

// Wig: his face sits in the opening, centred at (45, 55) of the 100 x 110
// drawing, with the top of his head at about y = 15.
function WigSvg({ style }: { style: React.CSSProperties }) {
  const id = useId().replace(/:/g, "")
  const curl = `wig-curl-${id}`
  // Curls framing the face, down both sides
  const sideCurls: [number, number, number][] = [
    [12, 34, 11], [8, 50, 10], [10, 66, 10], [14, 82, 9], [19, 95, 8],
    [78, 34, 11], [83, 50, 10], [81, 66, 10], [77, 82, 9], [72, 95, 8],
  ]
  // Curls across the top of the head and fringe
  const topCurls: [number, number, number][] = [
    [22, 24, 11], [34, 18, 11], [46, 16, 12], [58, 18, 11], [69, 24, 11],
    [27, 34, 8], [39, 31, 8], [51, 31, 8], [63, 34, 8],
  ]
  return (
    <svg viewBox="0 0 100 110" className="absolute overflow-visible drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]" style={style} aria-hidden="true">
      <defs>
        <radialGradient id={curl} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#e9e9ee" />
          <stop offset="1" stopColor="#b9bcc6" />
        </radialGradient>
      </defs>
      <g fill={`url(#${curl})`}>
        {/* Bun on top, with a red ribbon */}
        <circle cx="46" cy="4" r="13" />
        {sideCurls.map(([cx, cy, r], i) => (
          <circle key={`s${i}`} cx={cx} cy={cy} r={r} />
        ))}
        {topCurls.map(([cx, cy, r], i) => (
          <circle key={`t${i}`} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <path d="M34 12 C 40 16, 52 16, 58 12" stroke="#c62828" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M58 12 l 6 -4 l 1 7 Z" fill="#c62828" />
      {/* A few curl strokes for texture */}
      <g stroke="#a9adb8" strokeWidth="1" fill="none" strokeLinecap="round">
        <path d="M42 0 q 4 3 8 0" />
        <path d="M30 20 q 4 3 8 0" />
        <path d="M52 20 q 4 3 8 0" />
        <path d="M6 48 q 3 3 6 0" />
        <path d="M80 48 q 3 3 6 0" />
        <path d="M9 72 q 3 3 6 0" />
        <path d="M77 72 q 3 3 6 0" />
      </g>
    </svg>
  )
}

// Dress: a small neckline round his neck at about (49, 16) of the 170 x 345
// drawing, right under his chin. The sides follow his body (straight and widening, he's in a
// loose jersey) and the hem falls at y = 330, just below his shorts.
function DressSvg({ style }: { style: React.CSSProperties }) {
  const id = useId().replace(/:/g, "")
  const red = `dress-red-${id}`
  const fur = `dress-fur-${id}`
  return (
    <svg viewBox="0 0 170 345" className="absolute overflow-visible drop-shadow-[0_3px_4px_rgba(0,0,0,0.35)]" style={style} aria-hidden="true">
      <defs>
        <linearGradient id={red} x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#8e1414" />
          <stop offset="0.45" stopColor="#d32f2f" />
          <stop offset="1" stopColor="#8e1414" />
        </linearGradient>
        <linearGradient id={fur} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dfe3ea" />
        </linearGradient>
      </defs>
      {/* Bodice and skirt, following his outline with a little room */}
      {/* Lowered shoulder slopes off to the left; the raised one runs up into the arm */}
      <path
        d="M0 26 L 30 10 C 38 22, 58 22, 68 8 L 90 -6 L 118 -2 L 122 12 C 126 40, 130 80, 132 122 C 136 160, 142 196, 150 230 C 158 262, 164 300, 170 330 L 0 330 Z"
        fill={`url(#${red})`}
      />
      {/* Skirt folds */}
      <g stroke="#7a1010" strokeWidth="2" fill="none" opacity="0.5" strokeLinecap="round">
        <path d="M30 150 C 28 210, 24 270, 22 326" />
        <path d="M100 150 C 104 210, 110 270, 114 326" />
        <path d="M126 170 C 134 230, 144 280, 150 326" />
      </g>
      {/* Puff sleeve wrapped round the raised upper arm, fur cuff at the top */}
      <ellipse cx="103" cy="-10" rx="16" ry="22" transform="rotate(-8 103 -10)" fill={`url(#${red})`} />
      <path d="M90 -28 C 96 -34, 110 -35, 117 -31" stroke={`url(#${fur})`} strokeWidth="7" fill="none" strokeLinecap="round" />
      {/* Fur trim: neckline, down the front, and hem */}
      <path d="M28 10 C 37 24, 59 24, 70 7" stroke={`url(#${fur})`} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M44 22 L 56 22 L 72 330 L 58 330 Z" fill={`url(#${fur})`} />
      <path d="M0 326 L 170 326 L 172 345 L 0 345 Z" fill={`url(#${fur})`} />
      {/* Belt with a gold buckle */}
      <path d="M0 116 C 40 122, 100 122, 132 116 L 133 130 C 100 136, 40 136, 0 130 Z" fill="#1b1b1b" />
      <rect x="45" y="114" width="22" height="20" rx="3" fill="none" stroke="#f6d55c" strokeWidth="3.5" />
      {/* Buttons */}
      <circle cx="52" cy="58" r="4" fill="#d32f2f" />
      <circle cx="54" cy="88" r="4" fill="#d32f2f" />
    </svg>
  )
}

// Positions on the two hero photos, in % of the photo. Measured from the
// images in public/images/home.
// The bottle stands in Siggi's raised fist, its base over the top half of
// the fist (16x9 fist: x 48-85, y 284-314 px; 16x10: x 46-79, y 358-387 px).
const MRS_CLAUS = {
  "16x9": {
    aspect: 1672 / 941,
    dress: { left: -0.6, top: 47.6, width: 10.17 },
    wig: { left: -0.42, top: 37.2, width: 5.98 },
    bottle: { left: 2.93, top: 20.1, width: 1.79 },
  },
  "16x10": {
    aspect: 1586 / 992,
    dress: { left: -0.56, top: 52.2, width: 9.54 },
    wig: { left: -0.13, top: 43.45, width: 5.61 },
    bottle: { left: 2.9, top: 26.3, width: 1.89 },
  },
} as const

// A Hansa Julebrus held up in the fist, shown whole.
function JulebrusBottle({ style }: { style: React.CSSProperties }) {
  return (
    <img
      src="/images/christmas/hansa-julebrus.webp"
      alt=""
      aria-hidden="true"
      className="absolute drop-shadow-[0_2px_3px_rgba(0,0,0,0.4)]"
      style={{ ...style, transform: "rotate(-4deg)", transformOrigin: "50% 100%" }}
    />
  )
}

export function HeroMrsClaus() {
  return (
    <>
      {(["16x9", "16x10"] as const).map((key) => {
        const p = MRS_CLAUS[key]
        // Same breakpoint as the <picture> source switch in app/page.tsx
        const visibility =
          key === "16x10" ? "hidden [@media(max-aspect-ratio:17/10)]:block" : "block [@media(max-aspect-ratio:17/10)]:hidden"
        return (
          <CoverBox key={key} aspect={p.aspect} className={visibility}>
            <DressSvg style={{ left: `${p.dress.left}%`, top: `${p.dress.top}%`, width: `${p.dress.width}%` }} />
            <WigSvg style={{ left: `${p.wig.left}%`, top: `${p.wig.top}%`, width: `${p.wig.width}%` }} />
            <JulebrusBottle style={{ left: `${p.bottle.left}%`, top: `${p.bottle.top}%`, width: `${p.bottle.width}%` }} />
          </CoverBox>
        )
      })}
    </>
  )
}
