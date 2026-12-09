"use client"

import { useId } from "react"

// Santa hat drawn as an SVG (used on the club logos).
export function SantaHatSvg({
  className,
  style,
  blue = false,
}: {
  className?: string
  style?: React.CSSProperties
  // A blue nisse hat instead of Santa's red one
  blue?: boolean
}) {
  // Unique gradient ids: two hats are on the page (one hidden per breakpoint),
  // and a shared id would resolve to the hidden one and paint nothing.
  const id = useId().replace(/:/g, "")
  const red = `santa-hat-red-${id}`
  const fur = `santa-hat-fur-${id}`
  return (
    <svg viewBox="0 0 120 100" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={red} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={blue ? "#2f7be0" : "#e53935"} />
          <stop offset="1" stopColor={blue ? "#0f3a8a" : "#9b1111"} />
        </linearGradient>
        <radialGradient id={fur} cx="0.4" cy="0.35" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#d9dde3" />
        </radialGradient>
      </defs>
      {/* The cone, flopping over to the right */}
      <path
        d="M16 80 C 22 38, 52 10, 84 14 C 102 17, 110 30, 109 46 C 101 41, 93 39, 86 42 C 93 55, 99 68, 104 80 Z"
        fill={`url(#${red})`}
      />
      <path d="M86 42 C 93 55, 99 68, 104 80 L 96 80 C 93 66, 89 54, 86 42 Z" fill="#000" opacity="0.18" />
      {/* Fur band */}
      <rect x="8" y="72" width="104" height="22" rx="11" fill={`url(#${fur})`} />
      {/* Pompom */}
      <circle cx="109" cy="48" r="11" fill={`url(#${fur})`} />
    </svg>
  )
}

// A fluffy Santa beard shaped to his jawline. In the drawing the mouth sits
// at (60, 40) of the 120 x 130 viewBox: the beard hangs below it and the
// moustache sits on the upper lip, so the laugh still shows.
export function SantaBeardSvg({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const id = useId().replace(/:/g, "")
  const fur = `santa-beard-${id}`
  const puffs: [number, number, number][] = [
    [22, 44, 8], [98, 44, 8], [25, 64, 10], [95, 64, 10], [33, 84, 11], [87, 84, 11],
    [45, 103, 11], [75, 103, 11], [60, 115, 11],
  ]
  return (
    <svg viewBox="0 0 120 130" className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id={fur} cx="0.45" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#f1f3f6" />
          <stop offset="1" stopColor="#cfd6df" />
        </radialGradient>
      </defs>
      <g fill={`url(#${fur})`}>
        {/* Beard: up the cheeks to the sideburns, dipping under the mouth */}
        <path d="M18 20 C 14 50, 22 80, 38 100 C 46 112, 54 124, 60 128 C 66 124, 74 112, 82 100 C 98 80, 106 50, 102 20 C 96 32, 92 44, 86 50 C 76 57, 44 57, 34 50 C 28 44, 24 32, 18 20 Z" />
        {puffs.map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      {/* Curls */}
      <g fill="none" stroke="#c3ccd7" strokeWidth="1.4" strokeLinecap="round">
        <path d="M30 64 q 4 6 0 12" />
        <path d="M90 64 q -4 6 0 12" />
        <path d="M44 80 q 4 6 0 12" />
        <path d="M76 80 q -4 6 0 12" />
        <path d="M60 92 q 4 7 0 14" />
      </g>
      {/* Moustache */}
      <path
        d="M60 30 C 52 22, 37 20, 28 28 C 23 33, 27 39, 34 37 C 43 35, 52 34, 60 33 C 68 34, 77 35, 86 37 C 93 39, 97 33, 92 28 C 83 20, 68 22, 60 30 Z"
        fill={`url(#${fur})`}
        stroke="#c3ccd7"
        strokeWidth="0.8"
      />
    </svg>
  )
}

// Beard positions on the two hero photos, in % of the photo, for the player
// running on the right. Measured from the images in public/images/home.
const HERO_BEARDS = {
  "16x9": { aspect: 1672 / 941, left: 93.33, top: 17.85, width: 5.2, rotate: -5 },
  "16x10": { aspect: 1586 / 992, left: 93.49, top: 24.55, width: 5.2, rotate: -5 },
} as const

// A box the same size and position as the hero photo under object-cover +
// object-center, so % positions inside it land on the same spot of the
// photo whatever the window size. Needs a parent with container-type: size.
export function CoverBox({ aspect, className, children }: { aspect: number; className: string; children: React.ReactNode }) {
  return (
    <div
      className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${className}`}
      style={{ width: `max(100cqw, calc(100cqh * ${aspect}))`, aspectRatio: aspect }}
    >
      {children}
    </div>
  )
}

export function HeroSantaBeard() {
  return (
    <>
      {(["16x9", "16x10"] as const).map((key) => {
        const beard = HERO_BEARDS[key]
        // Same breakpoint as the <picture> source switch in app/page.tsx
        const visibility =
          key === "16x10" ? "hidden [@media(max-aspect-ratio:17/10)]:block" : "block [@media(max-aspect-ratio:17/10)]:hidden"
        return (
          <CoverBox key={key} aspect={beard.aspect} className={visibility}>
            <SantaBeardSvg
              className="absolute drop-shadow-[0_2px_3px_rgba(0,0,0,0.3)]"
              style={{
                left: `${beard.left}%`,
                top: `${beard.top}%`,
                width: `${beard.width}%`,
                // Tilted with his head, pivoting on the mouth
                transform: `rotate(${beard.rotate}deg)`,
                transformOrigin: "50% 30.8%",
              }}
            />
          </CoverBox>
        )
      })}
    </>
  )
}

// A blue nisse hat on Steffen Even, the bearded player on the right of the
// hero photo. The fur band sits on his hairline; tilted with his head.
// Measured on the photos in public/images/home (16x9: hairline at about
// x 1564-1631, y 157 px; 16x10: x 1486-1551, y 230 px).
const HERO_NISSE_HAT = {
  "16x9": { aspect: 1672 / 941, left: 93.0, top: 11.2, width: 5.02, rotate: -8 },
  "16x10": { aspect: 1586 / 992, left: 93.06, top: 18.0, width: 5.3, rotate: -8 },
} as const

export function HeroNisseHat() {
  return (
    <>
      {(["16x9", "16x10"] as const).map((key) => {
        const hat = HERO_NISSE_HAT[key]
        // Same breakpoint as the <picture> source switch in app/page.tsx
        const visibility =
          key === "16x10" ? "hidden [@media(max-aspect-ratio:17/10)]:block" : "block [@media(max-aspect-ratio:17/10)]:hidden"
        return (
          <CoverBox key={key} aspect={hat.aspect} className={visibility}>
            <SantaHatSvg
              blue
              className="absolute drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]"
              style={{
                left: `${hat.left}%`,
                top: `${hat.top}%`,
                width: `${hat.width}%`,
                transform: `rotate(${hat.rotate}deg)`,
                transformOrigin: "50% 83%",
              }}
            />
          </CoverBox>
        )
      })}
    </>
  )
}
