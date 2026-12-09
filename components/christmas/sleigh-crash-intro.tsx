"use client"

import { useEffect, useLayoutEffect, useState } from "react"
import { INTRO_SEEN_KEY } from "@/lib/intro-seen"

// Christmas replacement for the intro splash. Point of view: you are behind
// the screen as Santa's sleigh flies straight at it. Rudolph's nose smacks
// into the glass, the screen cracks, presents and snow burst out, and then
// the cracked glass falls away in shards to reveal the home page.
// Same contract as IntroSplash: once per session, waits for `ready`.

const APPROACH_MS = 1500 // sleigh flying in
const HOLD_MS = 900 // cracked screen stays at least this long
const SHATTER_MS = 1300 // shards falling

// Small seeded random so the server and the browser draw the same cracks.
function seeded(seed: number) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

type Shard = { clip: string; dx: number; rot: number; delay: number }

// Cracks radiate from the middle: angles around the impact point, and three
// rings of jagged distance. Each cell between two angles and two rings is a
// shard; the crack lines run along their edges.
function makeGlass() {
  const rand = seeded(20251224)
  const ANGLES = 10
  const rings = [0, 13, 32, 170]
  const angles = Array.from({ length: ANGLES }, (_, i) => ((i + rand() * 0.6) / ANGLES) * Math.PI * 2)
  const radius = angles.map(() => rings.map((r, ri) => (ri === 0 || ri === 3 ? r : r * (0.75 + rand() * 0.5))))
  const pt = (a: number, ai: number, ri: number) => {
    const r = radius[ai][ri]
    return [50 + Math.cos(a) * r * 0.75, 50 + Math.sin(a) * r] as const
  }
  const fmt = ([x, y]: readonly [number, number]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`

  const shards: Shard[] = []
  for (let ri = 0; ri < 3; ri++) {
    for (let ai = 0; ai < ANGLES; ai++) {
      const next = (ai + 1) % ANGLES
      const a1 = angles[ai]
      const a2 = next === 0 ? angles[0] + Math.PI * 2 : angles[next]
      const pts = ri === 0 ? [pt(a1, ai, 0), pt(a1, ai, 1), pt(a2, next, 1)] : [pt(a1, ai, ri), pt(a2, next, ri), pt(a2, next, ri + 1), pt(a1, ai, ri + 1)]
      const mid = (a1 + a2) / 2
      shards.push({
        clip: `polygon(${pts.map(fmt).join(", ")})`,
        dx: Math.cos(mid) * (40 + rand() * 80),
        rot: (rand() - 0.5) * 70,
        delay: ri * 90 + rand() * 220,
      })
    }
  }

  // Crack lines in a 100 x 100 box: radial lines out from the middle and
  // the jagged rings joining them.
  const lines: string[] = []
  angles.forEach((a, ai) => {
    const p = [0, 1, 2, 3].map((ri) => pt(a, ai, ri))
    lines.push(`M${p.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(" L")}`)
  })
  for (const ri of [1, 2]) {
    const p = angles.map((a, ai) => pt(a, ai, ri))
    lines.push(`M${p.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(" L")} Z`)
  }
  return { shards, cracks: lines.join(" ") }
}

const GLASS = makeGlass()

// Things that burst out at the impact: [angle deg, distance vmin, kind, color]
const BURST: [number, number, "gift" | "snow", string][] = [
  [-150, 48, "gift", "#c62828"], [-100, 40, "gift", "#1f6b3a"], [-40, 52, "gift", "#D4AF37"],
  [20, 44, "gift", "#2a6fd6"], [80, 50, "gift", "#c62828"], [140, 42, "gift", "#D4AF37"],
  ...Array.from({ length: 22 }, (_, i) => [i * 16.4 - 170, 30 + ((i * 37) % 40), "snow", "#ffffff"] as [number, number, "snow", string]),
]

// Snow streaks rushing past during the flight: [angle deg, delay s]
const STREAKS: [number, number][] = Array.from({ length: 36 }, (_, i) => [i * 10 + ((i * 7) % 5), ((i * 13) % 10) / 10])

export function SleighCrashIntro({ ready = true, onFinish }: { ready?: boolean; onFinish?: () => void }) {
  const [phase, setPhase] = useState<"approach" | "impact" | "shatter">("approach")
  const [holdDone, setHoldDone] = useState(false)
  const [mounted, setMounted] = useState(true)

  // Already played this session: skip it before paint.
  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(INTRO_SEEN_KEY)) setMounted(false)
    } catch {}
  }, [])

  // Visitors who ask for reduced motion skip the crash; the page shows once ready.
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches)
  }, [])
  useEffect(() => {
    if (reduced && ready) {
      try {
        sessionStorage.setItem(INTRO_SEEN_KEY, "1")
      } catch {}
      setMounted(false)
    }
  }, [reduced, ready])

  useEffect(() => {
    const t1 = setTimeout(() => setPhase((p) => (p === "approach" ? "impact" : p)), APPROACH_MS)
    const t2 = setTimeout(() => setHoldDone(true), APPROACH_MS + HOLD_MS)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  // Shatter only once the crack has been seen AND the page is ready, so the
  // glass never falls away onto a half-loaded page.
  useEffect(() => {
    if (holdDone && ready && phase === "impact") setPhase("shatter")
  }, [holdDone, ready, phase])

  useEffect(() => {
    if (phase !== "shatter") return
    try {
      sessionStorage.setItem(INTRO_SEEN_KEY, "1")
    } catch {}
    const t = setTimeout(() => setMounted(false), SHATTER_MS + 400)
    return () => clearTimeout(t)
  }, [phase])

  useEffect(() => {
    if (!mounted) onFinish?.()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted])

  useEffect(() => {
    document.body.style.overflow = mounted ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mounted])

  if (!mounted) return null
  const crashed = phase !== "approach"

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] overflow-hidden [html[data-intro-seen]_&]:hidden ${phase === "impact" ? "crash-shake" : ""}`}
    >
      {/* The glass: the night sky cut into shards, with cracks on each */}
      {GLASS.shards.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 ${phase === "shatter" ? "shard-fall" : ""}`}
          style={
            {
              clipPath: s.clip,
              background: "linear-gradient(180deg, #000 0%, #050d22 35%, #0b1d45 70%, #163370 100%)",
              "--dx": `${s.dx}px`,
              "--rot": `${s.rot}deg`,
              animationDelay: `${s.delay}ms`,
            } as React.CSSProperties
          }
        >
          {crashed && (
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <path d={GLASS.cracks} fill="none" stroke="rgba(230,240,255,0.85)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" className="crack-draw" />
              <path d={GLASS.cracks} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="5" vectorEffect="non-scaling-stroke" />
            </svg>
          )}
        </div>
      ))}

      {/* Flight: snow streaks rushing past and the sleigh coming straight at you */}
      {!crashed && (
        <>
          <div className="pointer-events-none absolute left-1/2 top-1/2">
            {STREAKS.map(([angle, delay], i) => (
              <span key={i} className="absolute left-0 top-0 block origin-left" style={{ transform: `rotate(${angle}deg)` }}>
                <span className="snow-streak block h-[2px] w-24 rounded-full bg-white/70" style={{ animationDelay: `${delay * 0.6}s` }} />
              </span>
            ))}
          </div>
          <div className="sleigh-approach absolute left-1/2 top-1/2 w-[46vmin]">
            <SleighHeadOn />
          </div>
        </>
      )}

      {/* Impact: flash, a nose print on the glass, stars, and things flying out */}
      {crashed && phase === "impact" && (
        <>
          <div className="crash-flash absolute inset-0 bg-white" />
          <div className="absolute left-1/2 top-1/2 h-[9vmin] w-[11vmin] -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(circle,rgba(255,60,50,0.75)_0%,rgba(200,20,20,0.45)_55%,transparent_75%)]" />
          <div className="crash-stars absolute left-1/2 top-1/2 h-0 w-0">
            {[0, 120, 240].map((a) => (
              <span key={a} className="absolute -ml-3 -mt-3 text-2xl text-[#f6d55c]" style={{ transform: `rotate(${a}deg) translateX(9vmin) rotate(-${a}deg)` }}>
                ★
              </span>
            ))}
          </div>
          {BURST.map(([angle, dist, kind, color], i) => (
            <span
              key={i}
              className="crash-burst absolute left-1/2 top-1/2"
              style={
                {
                  "--bx": `${(Math.cos((angle * Math.PI) / 180) * dist).toFixed(1)}vmin`,
                  "--by": `${(Math.sin((angle * Math.PI) / 180) * dist).toFixed(1)}vmin`,
                  "--br": `${(i * 47) % 360}deg`,
                } as React.CSSProperties
              }
            >
              {kind === "gift" ? (
                <svg viewBox="0 0 20 20" className="-ml-5 -mt-5 h-10 w-10">
                  <rect x="2" y="7" width="16" height="12" rx="1" fill={color} />
                  <rect x="1" y="5" width="18" height="4" rx="1" fill={color} opacity="0.85" />
                  <rect x="9" y="5" width="2.5" height="14" fill="#fff" />
                  <path d="M10 5 C 6 0, 3 3, 6 5 Z M10.5 5 C 14 0, 17 3, 14 5 Z" fill="#fff" />
                </svg>
              ) : (
                <span className="-ml-1.5 -mt-1.5 block h-3 w-3 rounded-full bg-white/90 blur-[1px]" />
              )}
            </span>
          ))}
        </>
      )}
    </div>
  )
}

// Rudolph and the team seen from the front, flying straight at you, with
// Santa behind in the sleigh waving his arms.
function SleighHeadOn() {
  return (
    // Shifted so Rudolph's nose (100, 124) sits on the point the sleigh flies at.
    <svg viewBox="0 0 200 180" className="overflow-visible" style={{ transform: "translate(-50%, -68.9%)" }}>
      {/* Sleigh and Santa, behind */}
      <g transform="translate(100 46)">
        <path d="M-34 10 C -34 -4, 34 -4, 34 10 L 30 26 L -30 26 Z" fill="#b71c1c" />
        <path d="M-34 10 C -20 4, 20 4, 34 10" fill="none" stroke="#D4AF37" strokeWidth="2.5" />
        <circle cx="0" cy="-6" r="9" fill="#f1c7a8" />
        <path d="M-9 -8 C -8 -22, 8 -22, 9 -8 Z" fill="#c62828" />
        <rect x="-10" y="-10" width="20" height="4" rx="2" fill="#fff" />
        <path d="M-7 -3 C -8 8, 8 8, 7 -3 C 4 0, -4 0, -7 -3 Z" fill="#fff" />
        <ellipse cx="0" cy="-2" rx="2.4" ry="2" fill="#5d1a1a" />
        {/* Arms up in panic */}
        <path d="M-12 2 L -26 -16" stroke="#c62828" strokeWidth="6" strokeLinecap="round" />
        <path d="M12 2 L 26 -16" stroke="#c62828" strokeWidth="6" strokeLinecap="round" />
        <circle cx="-27" cy="-18" r="3.5" fill="#fff" />
        <circle cx="27" cy="-18" r="3.5" fill="#fff" />
      </g>
      {/* Two reindeer either side */}
      {[-58, 58].map((x) => (
        <g key={x} transform={`translate(${100 + x} 92) scale(0.72)`}>
          <path d="M-10 -26 C -18 -40, -26 -42, -30 -54 M-18 -38 L -28 -36 M10 -26 C 18 -40, 26 -42, 30 -54 M18 -38 L 28 -36" stroke="#6d4c2f" strokeWidth="4" fill="none" strokeLinecap="round" />
          <ellipse cx="0" cy="0" rx="22" ry="28" fill="#8d5a33" />
          <ellipse cx="0" cy="14" rx="13" ry="10" fill="#c79a6b" />
          <circle cx="-8" cy="-6" r="4" fill="#fff" />
          <circle cx="8" cy="-6" r="4" fill="#fff" />
          <circle cx="-8" cy="-5" r="2" fill="#1a1a1a" />
          <circle cx="8" cy="-5" r="2" fill="#1a1a1a" />
          <ellipse cx="0" cy="12" rx="5" ry="4" fill="#3a2414" />
        </g>
      ))}
      {/* Rudolph in front, eyes wide */}
      <g transform="translate(100 112)">
        <path d="M-14 -32 C -24 -52, -34 -54, -40 -70 M-26 -50 L -40 -48 M-32 -60 L -44 -64 M14 -32 C 24 -52, 34 -54, 40 -70 M26 -50 L 40 -48 M32 -60 L 44 -64" stroke="#6d4c2f" strokeWidth="5" fill="none" strokeLinecap="round" />
        <ellipse cx="-30" cy="-22" rx="10" ry="5" fill="#8d5a33" transform="rotate(-25 -30 -22)" />
        <ellipse cx="30" cy="-22" rx="10" ry="5" fill="#8d5a33" transform="rotate(25 30 -22)" />
        <ellipse cx="0" cy="0" rx="28" ry="36" fill="#9a6439" />
        <ellipse cx="0" cy="18" rx="17" ry="14" fill="#d2a679" />
        <circle cx="-11" cy="-10" r="7" fill="#fff" />
        <circle cx="11" cy="-10" r="7" fill="#fff" />
        <circle cx="-11" cy="-9" r="2.6" fill="#1a1a1a" />
        <circle cx="11" cy="-9" r="2.6" fill="#1a1a1a" />
        <path d="M-19 -20 L -5 -17 M19 -20 L 5 -17" stroke="#4a2e19" strokeWidth="2.5" strokeLinecap="round" />
        <ellipse cx="0" cy="27" rx="7" ry="4" fill="#4a2414" />
        <circle cx="0" cy="12" r="9" fill="#ff2a1f" className="rudolph-nose" />
        <circle cx="-3" cy="9" r="2.6" fill="#fff" opacity="0.7" />
      </g>
    </svg>
  )
}
