"use client"

import { useId } from "react"

// Baubles hanging on strings from the top of the hero, gently swinging.
// Kept to the edges and the sky so they don't cover anyone's face.
const ORNAMENTS = [
  { left: "1.5%", length: 110, color: "#c62828", size: 30, delay: 0, mobile: true },
  { left: "4.5%", length: 40, color: "#D4AF37", size: 24, delay: 0.8, mobile: false },
  { left: "18%", length: 22, color: "#2e7d32", size: 26, delay: 1.6, mobile: false },
  { left: "30%", length: 50, color: "#D4AF37", size: 22, delay: 0.4, mobile: false, star: true },
  { left: "70%", length: 30, color: "#c62828", size: 26, delay: 1.2, mobile: false },
  { left: "82%", length: 14, color: "#1565c0", size: 22, delay: 2, mobile: false },
  { left: "95%", length: 6, color: "#D4AF37", size: 20, delay: 0.6, mobile: true },
]

function Bauble({ color, size }: { color: string; size: number }) {
  const id = useId().replace(/:/g, "")
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 40 48" className="drop-shadow-[0_3px_4px_rgba(0,0,0,0.45)]">
      <defs>
        <radialGradient id={`bauble-${id}`} cx="0.35" cy="0.45" r="0.75">
          <stop offset="0" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="0.25" stopColor={color} />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </radialGradient>
      </defs>
      <rect x="15" y="0" width="10" height="8" rx="1.5" fill="#cfa83a" />
      <circle cx="20" cy="28" r="19" fill={color} />
      <circle cx="20" cy="28" r="19" fill={`url(#bauble-${id})`} />
      <path d="M3 26 Q20 33 37 26" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.5" fill="none" />
      <path d="M2.5 31 Q20 38 37.5 31" stroke="#fff" strokeOpacity="0.3" strokeWidth="1" fill="none" />
    </svg>
  )
}

function Star({ size }: { size: number }) {
  return (
    <svg width={size * 1.3} height={size * 1.3} viewBox="0 0 40 40" className="ornament-twinkle drop-shadow-[0_0_6px_rgba(255,220,120,0.9)]">
      <path d="M20 2 L25 15 L39 15 L28 24 L32 38 L20 30 L8 38 L12 24 L1 15 L15 15 Z" fill="#f6d55c" stroke="#b8902a" strokeWidth="1" />
    </svg>
  )
}

export function HangingOrnaments() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-0">
      {ORNAMENTS.map((o, i) => (
        <div
          key={i}
          className={`ornament-swing absolute top-0 flex-col items-center ${o.mobile ? "flex" : "hidden md:flex"}`}
          style={{ left: o.left, animationDelay: `${o.delay}s`, animationDuration: `${3 + (i % 3) * 0.6}s` }}
        >
          <span className="w-px bg-[#e8dcc9]/70" style={{ height: o.length + 20 }} />
          {o.star ? <Star size={o.size} /> : <Bauble color={o.color} size={o.size} />}
        </div>
      ))}
    </div>
  )
}
