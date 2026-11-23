"use client"

import { useId } from "react"
import { CoverBox } from "@/components/christmas/santa-hat"

// Elf costume for player 23, running on the left of the hero photo:
// a floppy elf hat, a pointy ear and a zigzag collar with bells.

// Hat: the red band's centre sits at (65, 97) of the 160 x 120 drawing.
function ElfHatSvg({ style }: { style: React.CSSProperties }) {
  const id = useId().replace(/:/g, "")
  return (
    <svg viewBox="0 0 160 120" className="absolute overflow-visible drop-shadow-[0_2px_3px_rgba(0,0,0,0.35)]" style={style} aria-hidden="true">
      <defs>
        <linearGradient id={`elf-hat-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4caf50" />
          <stop offset="1" stopColor="#1b5e20" />
        </linearGradient>
      </defs>
      {/* Cone, flopping back over his head */}
      <path
        d="M14 92 C 22 52, 50 20, 92 14 C 118 10, 140 24, 150 52 C 140 44, 128 40, 116 42 C 120 60, 122 78, 120 92 Z"
        fill={`url(#elf-hat-${id})`}
      />
      <path d="M116 42 C 120 60, 122 78, 120 92 L 110 92 C 112 76, 113 58, 116 42 Z" fill="#000" opacity="0.15" />
      <path d="M40 60 C 60 40, 90 30, 120 32" stroke="#a5d6a7" strokeWidth="2" fill="none" opacity="0.5" strokeLinecap="round" />
      {/* Band with gold trim */}
      {/* Band curving round his head, front (left) to back (right) */}
      <path d="M8 88 Q 66 98 124 86 L 124 104 Q 66 118 8 106 Z" fill="#c62828" />
      <path d="M9 91 Q 66 101 123 89 M9 103 Q 66 115 123 101" stroke="#f6d55c" strokeWidth="2" fill="none" />
      {/* Bell */}
      <circle cx="151" cy="58" r="7" fill="#f6d55c" stroke="#b8902a" strokeWidth="1.2" />
      <path d="M146 60 L 156 60" stroke="#b8902a" strokeWidth="1.2" />
      <circle cx="151" cy="62" r="1.4" fill="#7a5410" />
    </svg>
  )
}

// Pointy elf ear, base of the ear at (12, 32) of the 30 x 40 drawing.
function ElfEarSvg({ style }: { style: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 30 40" className="absolute overflow-visible" style={style} aria-hidden="true">
      <path d="M4 36 C 2 26, 8 14, 28 2 C 24 14, 22 26, 18 36 C 14 39, 8 39, 4 36 Z" fill="#d9a07f" stroke="#a8705a" strokeWidth="1" />
      <path d="M9 32 C 9 25, 13 17, 23 9" stroke="#b97f66" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

// Zigzag collar curving round the neck: the neckline is a curve sagging
// from (2, 3) through (40, 12) to (78, 3) of the 80 x 36 drawing. The
// points shrink towards the ends, where the collar wraps out of sight.
const COLLAR_POINTS = 9
function collarCurve(t: number) {
  // Quadratic bezier (2,3) -> control (40,21) -> (78,3), and its normal
  const x = (1 - t) ** 2 * 2 + 2 * (1 - t) * t * 40 + t ** 2 * 78
  const y = (1 - t) ** 2 * 3 + 2 * (1 - t) * t * 21 + t ** 2 * 3
  const dx = 2 * (1 - t) * 38 + 2 * t * 38
  const dy = 2 * (1 - t) * 18 + 2 * t * -18
  const len = Math.hypot(dx, dy)
  return { x, y, nx: -dy / len, ny: dx / len }
}
const COLLAR_TEETH = Array.from({ length: COLLAR_POINTS }, (_, i) => {
  const a = collarCurve(i / COLLAR_POINTS)
  const b = collarCurve((i + 1) / COLLAR_POINTS)
  const m = collarCurve((i + 0.5) / COLLAR_POINTS)
  const depth = 7 + 10 * Math.sin(Math.PI * ((i + 0.5) / COLLAR_POINTS)) // foreshortened at the ends
  const tip = { x: m.x + m.nx * depth, y: m.y + m.ny * depth }
  return { d: `M${a.x.toFixed(1)} ${a.y.toFixed(1)} L ${b.x.toFixed(1)} ${b.y.toFixed(1)} L ${tip.x.toFixed(1)} ${tip.y.toFixed(1)} Z`, tip, bell: depth / 6 }
})

function ElfCollarSvg({ style }: { style: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 80 36" className="absolute overflow-visible drop-shadow-[0_2px_2px_rgba(0,0,0,0.35)]" style={style} aria-hidden="true">
      {COLLAR_TEETH.map((tooth, i) => (
        <g key={i}>
          <path d={tooth.d} fill={i % 2 ? "#c62828" : "#2e7d32"} />
          <circle cx={tooth.tip.x} cy={tooth.tip.y} r={tooth.bell} fill="#f6d55c" stroke="#b8902a" strokeWidth="0.5" />
        </g>
      ))}
      {/* The band itself, following the curve */}
      <path d="M2 3 Q 40 21 78 3" stroke="#1b5e20" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}

// Positions on the two hero photos, in % of the photo. Measured from the
// images in public/images/home.
const ELF = {
  "16x9": {
    aspect: 1672 / 941,
    ear: { left: 6.46, top: 25.08, width: 1.8 },
    hat: { left: 3.73, top: 18.19, width: 7.0, rotate: -15 },
    collar: { left: 5.75, top: 30.6, width: 2.9, rotate: -22 },
  },
  "16x10": {
    aspect: 1586 / 992,
    ear: { left: 6.38, top: 31.4, width: 1.85 },
    hat: { left: 3.56, top: 25.44, width: 7.2, rotate: -15 },
    collar: { left: 5.5, top: 36.65, width: 3.0, rotate: -26 },
  },
} as const

export function HeroElf() {
  return (
    <>
      {(["16x9", "16x10"] as const).map((key) => {
        const elf = ELF[key]
        // Same breakpoint as the <picture> source switch in app/page.tsx
        const visibility =
          key === "16x10" ? "hidden [@media(max-aspect-ratio:17/10)]:block" : "block [@media(max-aspect-ratio:17/10)]:hidden"
        return (
          <CoverBox key={key} aspect={elf.aspect} className={visibility}>
            <ElfCollarSvg
              style={{
                left: `${elf.collar.left}%`,
                top: `${elf.collar.top}%`,
                width: `${elf.collar.width}%`,
                transform: `rotate(${elf.collar.rotate}deg)`,
                transformOrigin: "50% 20%",
              }}
            />
            <ElfEarSvg style={{ left: `${elf.ear.left}%`, top: `${elf.ear.top}%`, width: `${elf.ear.width}%` }} />
            <ElfHatSvg
              style={{
                left: `${elf.hat.left}%`,
                top: `${elf.hat.top}%`,
                width: `${elf.hat.width}%`,
                transform: `rotate(${elf.hat.rotate}deg)`,
                transformOrigin: "40.6% 80.8%",
              }}
            />
          </CoverBox>
        )
      })}
    </>
  )
}
