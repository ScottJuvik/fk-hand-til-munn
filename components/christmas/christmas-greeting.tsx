"use client"

import { useEffect, useState } from "react"
import { Mountains_of_Christmas } from "next/font/google"
import { Gift } from "lucide-react"

const festive = Mountains_of_Christmas({ subsets: ["latin"], weight: "700" })

function Sparkle({ className = "", delay = 0 }: { className?: string; delay?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`ornament-twinkle drop-shadow-[0_0_6px_rgba(255,220,120,0.9)] ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <path d="M12 0 C 13 8, 16 11, 24 12 C 16 13, 13 16, 12 24 C 11 16, 8 13, 0 12 C 8 11, 11 8, 12 0 Z" fill="#f6d55c" />
    </svg>
  )
}

// "God jul" plus a countdown to Christmas Eve (when Norway celebrates).
// Worked out after mount so the server and browser render the same HTML.
function countdownText(now: Date): string {
  const year = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear()
  const eve = new Date(year, 11, 24)
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const days = Math.round((eve.getTime() - today.getTime()) / 86_400_000)
  if (days > 1) return `${days} days until Christmas Eve`
  if (days === 1) return "Christmas Eve is tomorrow!"
  if (days === 0) return "It's Christmas Eve!"
  if (now.getMonth() === 11 && now.getDate() <= 30) return "Merry Christmas from the whole squad"
  return "Godt nytt år!"
}

export function ChristmasGreeting() {
  const [text, setText] = useState<string | null>(null)
  useEffect(() => setText(countdownText(new Date())), [])
  const letters = "God Jul!".split("")

  return (
    <div className="-mt-3 mb-8 flex flex-col items-center gap-3">
      <div className="flex items-center gap-3 md:gap-5">
        <div className="relative h-10 w-10">
          <Sparkle className="absolute right-0 top-0 h-7 w-7" />
          <Sparkle className="absolute bottom-0 left-0 h-4 w-4" delay={0.9} />
        </div>
        <p
          aria-label="God Jul!"
          className={`${festive.className} text-5xl leading-none md:text-7xl [filter:drop-shadow(0_3px_0_#7f1d1d)_drop-shadow(0_0_18px_rgba(212,175,55,0.45))]`}
        >
          {letters.map((ch, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="greeting-letter god-jul-shimmer inline-block"
              style={{ animationDelay: `${i * 0.09}s, 0s` }}
            >
              {ch === " " ? "\u00a0" : ch}
            </span>
          ))}
        </p>
        <div className="relative h-10 w-10">
          <Sparkle className="absolute left-0 top-0 h-7 w-7" delay={0.5} />
          <Sparkle className="absolute bottom-0 right-0 h-4 w-4" delay={1.3} />
        </div>
      </div>
      <p
        className={`flex items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#7f1d1d]/80 px-4 py-1.5 text-sm font-semibold tracking-wide text-white shadow-[0_0_20px_rgba(127,29,29,0.6)] backdrop-blur-sm transition-opacity duration-500 ${
          text ? "opacity-100" : "opacity-0"
        }`}
      >
        <Gift className="h-4 w-4 text-[#f6d55c]" aria-hidden="true" />
        {text ?? "\u00a0"}
      </p>
    </div>
  )
}
