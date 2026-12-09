"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Calendar, MapPin, Clock, ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { TeamGrungeBackdrop } from "@/components/team-grunge-backdrop"
import { ChristmasLoader } from "@/components/christmas/christmas-loader"
import { getNyttarsbordState } from "@/actions/public-data"

const OUR_TEAM_LOGO = "/logos/club/htm-logo-official.png"
// The squad at last year's Nyttårsbord in the klubbhus.
const BACKGROUND = "/images/christmas/nyttarsbord.webp"
const LOCATION = "Nardo klubbhus"
const OLD_BOYS_COLOR = "#D4AF37"

// The off-season placeholder for the upcoming match card: the Nyttårsbord,
// with the current squad against HTM Old Boys.
// 30 January after this season: next year's while we're in the autumn.
export function nyttarsbordDate() {
  const now = new Date()
  const year = now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear()
  return new Date(year, 0, 30).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
}

// The upcoming match card in the off-season: the Nyttårsbord once it's
// revealed on /admin/lineups, a "coming soon" card until then.
export function NyttarsbordUpcoming() {
  const [revealed, setRevealed] = useState<boolean | null>(null)

  useEffect(() => {
    getNyttarsbordState()
      .then((state) => setRevealed(state.revealed))
      .catch(() => setRevealed(false))
  }, [])

  if (revealed === null) return <ChristmasLoader label="Loading upcoming match" fullScreen={false} />
  return revealed ? <NyttarsbordMatch /> : <ComingSoonMatch />
}

function ComingSoonMatch() {
  return (
    <Card className="w-full mx-auto relative overflow-hidden border-0 bg-gradient-to-r from-black to-gray-800 text-white shadow-[0_1px_2px_rgba(0,0,0,0.5),0_4px_8px_rgba(0,0,0,0.35),0_16px_32px_-8px_rgba(0,0,0,0.55),0_40px_70px_-20px_rgba(0,0,0,0.7)]">
      <CardContent className="relative p-4 sm:p-6">
        <div className="text-center">
          <h3 className="text-base sm:text-lg font-bold text-gray-300">NEXT UP</h3>
          <p className="mt-1 mb-6 text-3xl sm:text-5xl font-bold tracking-wide text-[#D4AF37] [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]">
            COMING SOON
          </p>
          <div className="flex items-center justify-center gap-6 sm:gap-10 mb-6">
            <img src={OUR_TEAM_LOGO} alt="FK Hånd til Munn" className="w-[72px] h-[72px] sm:w-[96px] sm:h-[96px] object-contain" />
            <span className="text-3xl sm:text-5xl font-black text-gray-400">VS</span>
            <span
              aria-label="To be revealed"
              className="flex w-[72px] h-[72px] sm:w-[96px] sm:h-[96px] items-center justify-center text-5xl sm:text-7xl font-black text-[#D4AF37]"
            >
              ?
            </span>
          </div>
          <p className="text-sm sm:text-base text-gray-300">More info soon.</p>
        </div>
      </CardContent>
    </Card>
  )
}

export function NyttarsbordMatch() {
  const date = nyttarsbordDate()
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${LOCATION} Trondheim`)}`

  return (
    <Card className="w-full mx-auto relative overflow-hidden border-0 bg-gradient-to-r from-black to-gray-800 text-white shadow-[0_1px_2px_rgba(0,0,0,0.5),0_4px_8px_rgba(0,0,0,0.35),0_16px_32px_-8px_rgba(0,0,0,0.55),0_40px_70px_-20px_rgba(0,0,0,0.7)]">
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage: `url('${BACKGROUND}')`,
          backgroundSize: "cover",
          backgroundPosition: "center 60%",
        }}
      />
      {/* Darker in the middle where the text sits, so it stays readable */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.75)_0%,rgba(0,0,0,0.45)_70%,rgba(0,0,0,0.3)_100%)]" />
      <CardContent className="relative p-4 sm:p-6">
        <div className="text-center mb-4">
          <h3 className="text-base sm:text-lg font-bold text-gray-300">NEXT UP</h3>
          <p className="mt-1 mb-6 text-3xl sm:text-5xl font-bold tracking-wide text-[#D4AF37] [text-shadow:0_2px_12px_rgba(0,0,0,0.8)]">
            NYTTÅRSBORD
          </p>

          <div className="flex flex-col items-center gap-4 mb-8 md:flex-row md:justify-center md:gap-0">
            <Side name="FK Hånd til Munn" color="#FFFFFF">
              <img
                src={OUR_TEAM_LOGO}
                alt="FK Hånd til Munn"
                className="relative w-[86px] h-[86px] sm:w-[110px] sm:h-[110px] md:w-[156px] md:h-[156px] object-contain"
              />
            </Side>

            <div className="flex items-center justify-center gap-6 sm:gap-10 md:gap-14 md:mx-8">
              <Slash color="#FFFFFF" />
              <div className="text-[40px] sm:text-[56px] md:text-[81px] font-bold text-white leading-none">VS</div>
              <Slash color={OLD_BOYS_COLOR} />
            </div>

            <Side name="HTM Old Boys" color={OLD_BOYS_COLOR} flip>
              <div className="relative">
                <img
                  src={OUR_TEAM_LOGO}
                  alt="HTM Old Boys"
                  className="w-[86px] h-[86px] sm:w-[110px] sm:h-[110px] md:w-[156px] md:h-[156px] object-contain [filter:sepia(1)_saturate(0.8)_brightness(0.9)]"
                />
                {/* A tweed sixpence on the Old Boys crest */}
                <img
                  src="/images/christmas/sixpence.webp"
                  alt=""
                  className="pointer-events-none absolute left-1/2 top-[-21%] w-[64%] -translate-x-1/2 rotate-[6deg] drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]"
                />
                <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 -rotate-6 rounded-sm bg-[#D4AF37] px-2 py-0.5 text-[10px] sm:text-xs font-bold tracking-wider text-black shadow">
                  OLD BOYS
                </span>
              </div>
            </Side>
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm sm:text-base font-medium text-white">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>{date}</span>
              </div>
              <div className="h-4 w-[2px] bg-white/40" />
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>18:00</span>
              </div>
            </div>

            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto flex w-fit items-center justify-center gap-2 text-xs sm:text-sm text-gray-400 transition-colors duration-200 hover:font-bold hover:text-gray-300"
            >
              <MapPin className="w-4 h-4" />
              <span>{LOCATION}</span>
            </a>

            <p className="mx-auto max-w-md pt-3 text-sm sm:text-base text-gray-200">
              Lining up in a 4-4-2: four pils at the back, four in midfield, two up front and one in goal.
              Full time when the last man is hugging the toilet.
            </p>
            <p className="text-sm sm:text-base text-gray-400">Oh, and there will be good food too.
            </p>
            <p className="text-xs text-gray-500">Maybe there even will be a futsal turney against the Old Boys also?</p>
            <div className="pt-2">
              <Link
                href="/lineup"
                className="mx-auto flex w-fit items-center justify-center gap-1 text-xs sm:text-sm font-medium text-[#D4AF37] underline-offset-4 hover:underline"
              >
                <span>View lineup</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function Side({ name, color, flip = false, children }: { name: string; color: string; flip?: boolean; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center md:mx-4 md:flex-1">
      <div className="relative w-[110px] h-[110px] sm:w-[140px] sm:h-[140px] md:w-[200px] md:h-[200px] flex items-center justify-center mb-2">
        <TeamGrungeBackdrop
          color={color}
          flip={flip}
          className="absolute left-1/2 top-1/2 w-[190px] sm:w-[240px] md:w-[320px] -translate-x-1/2 -translate-y-1/2 aspect-[1695/928]"
        />
        {children}
      </div>
      <span className="text-sm sm:text-base font-medium text-center mt-2">{name}</span>
      <div className="mt-2 h-[3px] w-14 rounded-full" style={{ backgroundColor: color }} />
    </div>
  )
}

function Slash({ color }: { color: string }) {
  return (
    <div
      className="w-[2px] h-[60px] sm:h-[90px] md:w-[3px] md:h-[130px]"
      style={{ background: `linear-gradient(to bottom, transparent, ${color} 50%, transparent)`, transform: "rotate(30deg)" }}
    />
  )
}
