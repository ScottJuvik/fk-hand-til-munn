"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

// Festive lines shown while something loads, picked by what is loading
// (the plain label from LoadingSpinner) and cycled every couple of seconds.
const MESSAGES: Record<string, string[]> = {
  stats: [
    "Santa is checking who's been naughty or nice…",
    "Elves are counting every goal…",
    "Making a list, checking it twice…",
  ],
  players: [
    "Rounding up the squad from the julebord…",
    "Fitting everyone with a Santa hat…",
    "Dragging the keeper out from under the tree…",
  ],
  lineup: [
    "Santa is picking his starting eleven…",
    "Reindeer warming up on the wings…",
  ],
  match: [
    "Scraping the snow off the scoreboard…",
    "Rudolph is lighting up the pitch…",
  ],
  news: [
    "Fresh from the North Pole press room…",
    "Elves are proofreading the headlines…",
  ],
  default: [
    "Unwrapping…",
    "Warming up the gløgg…",
    "Shovelling snow off the pitch…",
    "Untangling the Christmas lights…",
  ],
}

function messagesFor(label = "") {
  const l = label.toLowerCase()
  if (l.includes("statistic")) return MESSAGES.stats
  if (l.includes("lineup")) return MESSAGES.lineup
  if (l.includes("player")) return MESSAGES.players
  if (l.includes("match")) return MESSAGES.match
  if (l.includes("news") || l.includes("article")) return MESSAGES.news
  return MESSAGES.default
}

const BULB_COLORS = ["#f2283c", "#ffd21f", "#1fc95a"]

interface ChristmasLoaderProps {
  label?: string
  fullScreen?: boolean
}

// A football in a Santa hat bouncing in the snow, with a rotating festive message.
export function ChristmasLoader({ label, fullScreen = true }: ChristmasLoaderProps) {
  const messages = messagesFor(label)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % messages.length), 2200)
    return () => clearInterval(timer)
  }, [messages.length])

  return (
    <div
      role="status"
      aria-label={label || "Loading"}
      className={cn("flex flex-col items-center justify-center gap-4", fullScreen ? "min-h-screen xmas-sky" : "py-10")}
    >
      <div className="relative h-24 w-24" aria-hidden="true">
        {/* Falling flakes */}
        {[12, 40, 68, 84].map((left, i) => (
          <span
            key={left}
            className="loader-flake absolute top-0 text-sky-200"
            style={{ left: `${left}%`, animationDelay: `${i * 0.45}s` }}
          >
            ❄
          </span>
        ))}
        <div className="loader-ball absolute left-1/2 top-2 -ml-6 h-12 w-12">
          <BallInHat />
        </div>
        <div className="loader-shadow absolute bottom-1 left-1/2 -ml-6 h-2 w-12 rounded-full bg-black/15" />
      </div>

      <div className="flex flex-col items-center gap-2 px-4 text-center">
        <span key={index} className="loader-message text-lg font-medium text-gray-700">
          {messages[index % messages.length]}
        </span>
        <span className="flex gap-2">
          {BULB_COLORS.map((color, i) => (
            <span
              key={color}
              className="christmas-bulb h-[11px] w-[7px] rounded-[45%_45%_50%_50%/35%_35%_65%_65%]"
              style={{ color, backgroundColor: color, animationDelay: `${i * 0.35}s`, animationDuration: "1.1s" }}
            />
          ))}
        </span>
      </div>
    </div>
  )
}

function BallInHat() {
  return (
    <svg viewBox="0 0 48 56" className="h-full w-full overflow-visible">
      {/* Football */}
      <g transform="translate(24 34)">
        <circle r="18" fill="#fff" stroke="#1f2937" strokeWidth="2" />
        <path d="M0 -7 L6.7 -2.2 L4.1 5.7 H-4.1 L-6.7 -2.2 Z" fill="#1f2937" />
        <path d="M0 -7 V-17 M6.7 -2.2 L16 -5.5 M4.1 5.7 L10 14 M-4.1 5.7 L-10 14 M-6.7 -2.2 L-16 -5.5" stroke="#1f2937" strokeWidth="1.6" />
      </g>
      {/* Santa hat */}
      <path d="M8 22 C 10 6, 26 -2, 38 2 C 44 4, 46 10, 44 15 C 40 12, 36 12, 33 14 L 40 22 Z" fill="#d32f2f" />
      <rect x="5" y="19" width="38" height="7" rx="3.5" fill="#fff" stroke="#e5e7eb" />
      <circle cx="44" cy="15" r="4.5" fill="#fff" stroke="#e5e7eb" />
    </svg>
  )
}
