"use client"

import { useEffect, useRef, useState } from "react"

// A green Christmas thief who tiptoes across the bottom of the hero with
// Janus' A-sluttspill trophy. Try to grab him and he scurries off with it.

const SNEAK_SPEED = 85 // px per second
const FLEE_SPEED = 520
const PAUSE_BETWEEN_RUNS = 7000 // ms off screen before he tries again
const THIEF_WIDTH = 102

export function Trophy(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 40 48" aria-hidden="true" {...props}>
      <defs>
        <linearGradient id="thief-trophy-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff2b0" />
          <stop offset="0.4" stopColor="#f2c94c" />
          <stop offset="1" stopColor="#a67c1a" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#c99a2e" strokeWidth="3">
        <path d="M8 8 C 0 8, 0 20, 10 21" />
        <path d="M32 8 C 40 8, 40 20, 30 21" />
      </g>
      <path d="M7 4 L33 4 C 33 18, 28 26, 20 27 C 12 26, 7 18, 7 4 Z" fill="url(#thief-trophy-gold)" />
      <rect x="17.5" y="27" width="5" height="8" fill="#c99a2e" />
      <rect x="10" y="35" width="20" height="5" rx="1" fill="url(#thief-trophy-gold)" />
      <rect x="7" y="40" width="26" height="7" rx="1.5" fill="#5b3a12" />
      <text x="20" y="18" textAnchor="middle" fontSize="11" fontWeight="800" fill="#7a5410" fontFamily="system-ui">
        A
      </text>
    </svg>
  )
}

// The thief himself, facing left: a lanky, hunched green creature with a
// floppy stocking cap, tiptoeing on curled shoes with the trophy hugged to
// his chest. Original character.
function Thief({ fleeing }: { fleeing: boolean }) {
  const leg = fleeing ? "thief-leg-fast" : "thief-leg"
  return (
    <svg viewBox="0 0 120 160" className="h-full w-full overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id="thief-fur" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8bc34a" />
          <stop offset="1" stopColor="#3f6f1d" />
        </linearGradient>
        <linearGradient id="thief-cap" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8e1f3d" />
          <stop offset="1" stopColor="#5a1026" />
        </linearGradient>
      </defs>

      {/* Back leg */}
      <g className={leg} style={{ transformOrigin: "70px 106px", animationDelay: fleeing ? "-0.11s" : "-0.45s" }}>
        <path d="M70 106 L78 127 L70 147" stroke="#4d8423" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M71 146 C 64 149, 57 148, 54 141 C 58 145, 63 144, 72 143 Z" fill="#3b2a1a" />
      </g>

      {/* Body: hunched forward, furry */}
      <path d="M44 70 C 32 86, 38 112, 60 113 C 82 113, 88 92, 78 72 C 71 61, 52 60, 44 70 Z" fill="url(#thief-fur)" />
      <g stroke="#3a661a" strokeWidth="1.3" strokeLinecap="round" fill="none">
        <path d="M80 80 l 4 -1" /><path d="M83 90 l 4 1" /><path d="M80 101 l 4 2" />
        <path d="M52 111 l -1 4" /><path d="M62 113 l 0 4" /><path d="M71 111 l 2 4" />
      </g>

      {/* Front leg */}
      <g className={leg} style={{ transformOrigin: "56px 106px" }}>
        <path d="M56 106 L48 127 L44 147" stroke="#5a9a2a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M45 146 C 37 149, 30 147, 27 140 C 31 144, 37 143, 46 142 Z" fill="#4a3420" />
      </g>

      {/* Back arm, reaching round the trophy */}
      <path d="M70 76 C 62 84, 50 88, 40 86" stroke="#4d8423" strokeWidth="4.5" strokeLinecap="round" fill="none" />

      {/* Trophy hugged to the chest */}
      <g transform="rotate(-10 33 86)" className="thief-trophy-shine">
        <Trophy x={14} y={63} width={38} height={46} />
      </g>

      {/* Name tag still tied to the handle: whose trophy it really is */}
      <g className="thief-tag-swing" style={{ transformOrigin: "15px 79px" }}>
        <path d="M15 79 L 8 93" stroke="#e8dcc9" strokeWidth="0.9" fill="none" />
        <g transform="rotate(-8 6 100)">
          <path d="M-14 93 L 22 93 L 26 100 L 22 107 L -14 107 Z" fill="#f4ecd8" stroke="#b8a57a" strokeWidth="0.8" />
          <circle cx="21" cy="100" r="1.4" fill="#b8a57a" />
          <text x="3" y="103.3" textAnchor="middle" fontSize="9" fontWeight="800" letterSpacing="0.6" fill="#7f1d1d" fontFamily="system-ui, sans-serif">
            JANUS
          </text>
        </g>
      </g>

      {/* Front arm with long fingers wrapped over the cup */}
      <path d="M50 74 C 44 82, 36 84, 30 80" stroke="#5a9a2a" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <g stroke="#5a9a2a" strokeWidth="2.2" strokeLinecap="round" fill="none">
        <path d="M30 80 C 26 79, 23 76, 22 72" />
        <path d="M30 80 C 25 81, 21 79, 19 76" />
        <path d="M30 80 C 26 83, 22 83, 19 81" />
      </g>

      {/* Ears */}
      <path d="M54 46 L80 32 L56 56 Z" fill="#5a9a2a" />
      <path d="M56 47 L74 37 L57 53 Z" fill="#c98a8a" opacity="0.7" />
      {/* Head, jutting forward */}
      <ellipse cx="40" cy="52" rx="20" ry="17" fill="url(#thief-fur)" />
      <path d="M22 60 C 26 66, 34 69, 44 68" stroke="#3a661a" strokeWidth="1" fill="none" opacity="0.6" />

      {/* Floppy stocking cap trailing behind */}
      <path d="M22 44 C 24 28, 50 24, 60 36 C 72 30, 86 34, 94 48 C 86 44, 76 42, 66 46 C 60 44, 40 42, 22 44 Z" fill="url(#thief-cap)" />
      <path d="M60 36 C 72 30, 86 34, 94 48" stroke="#d4af37" strokeWidth="2" fill="none" strokeDasharray="5 4" />
      <rect x="20" y="41" width="42" height="6" rx="3" fill="#d4af37" />
      <circle cx="95" cy="50" r="5" fill="#f1e6c8" />

      {/* Face: heavy-lidded sly eyes, one brow cocked, wide crooked grin */}
      <ellipse cx="31" cy="53" rx="5.5" ry="4.5" fill="#f4f1d0" />
      <ellipse cx="45" cy="53" rx="5.5" ry="4.5" fill="#f4f1d0" />
      <circle cx="29.5" cy="54.5" r="2.2" fill="#1a1a1a" />
      <circle cx="43.5" cy="54.5" r="2.2" fill="#1a1a1a" />
      <path d="M25 52.5 C 28 49.5, 34 49.5, 37 52 L 37 50 L 25 50 Z" fill="#4d8423" />
      <path d="M39 52 C 42 49.5, 48 49.5, 51 52.5 L 51 50 L 39 50 Z" fill="#4d8423" />
      <path d="M25 48 L 36 49.5" stroke="#2f5414" strokeWidth="2" strokeLinecap="round" />
      <path d="M40 48.5 C 44 45, 49 45, 52 47" stroke="#2f5414" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M23 56 C 21 57, 20 59, 22 60" stroke="#3a661a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M24 61 C 30 66, 42 66, 52 59 C 50 63, 46 66, 44 66" fill="#2b0f0f" stroke="#2f5414" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M28 62.5 L 30 64.5 L 32 63 L 34 65.5 L 36 63.5 L 38 65.5 L 40 63 L 42 64.5 L 45 62" fill="none" stroke="#f4f1d0" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M52 59 C 54 57, 55 55, 54 53" stroke="#2f5414" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  )
}

type Phase = "sneak" | "flee"

export function TrophyThief() {
  const boxRef = useRef<HTMLDivElement>(null)
  const walkerRef = useRef<HTMLButtonElement>(null)
  const phaseRef = useRef<Phase>("sneak")
  const xRef = useRef(0)
  const [phase, setPhase] = useState<Phase>("sneak")
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    setEnabled(true)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const box = boxRef.current
    const walker = walkerRef.current
    if (!box || !walker) return

    let frame = 0
    let last = performance.now()
    let waitUntil = performance.now() + 2500 // first appearance shortly after load
    xRef.current = box.clientWidth + 40

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      if (now >= waitUntil) {
        const speed = phaseRef.current === "flee" ? FLEE_SPEED : SNEAK_SPEED
        xRef.current -= speed * dt
        if (xRef.current < -THIEF_WIDTH - 40) {
          // Off the left edge: wait, then sneak in again from the right
          waitUntil = now + PAUSE_BETWEEN_RUNS
          xRef.current = box.clientWidth + 40
          phaseRef.current = "sneak"
          setPhase("sneak")
        }
        walker.style.transform = `translateX(${xRef.current}px)`
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [enabled])

  // Trying to grab him only makes him scurry off faster. The trophy stays his.
  const spook = () => {
    if (phaseRef.current !== "sneak") return
    phaseRef.current = "flee"
    setPhase("flee")
  }

  if (!enabled) return null

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-16 z-10 h-[150px] overflow-hidden md:bottom-24"
    >
      <button
        ref={walkerRef}
        type="button"
        tabIndex={-1}
        onClick={spook}
        onMouseEnter={spook}
        className="pointer-events-auto absolute bottom-0 left-0 cursor-pointer"
        style={{ transform: "translateX(-9999px)", width: THIEF_WIDTH }}
      >
        <span
          className={`block h-[136px] w-full [filter:drop-shadow(0_0_10px_rgba(160,230,110,0.35))_drop-shadow(0_4px_4px_rgba(0,0,0,0.6))] ${
            phase === "sneak" ? "thief-sneak" : "thief-scurry"
          }`}
        >
          <Thief fleeing={phase === "flee"} />
        </span>
      </button>
    </div>
  )
}
