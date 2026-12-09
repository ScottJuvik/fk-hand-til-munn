// The lineup page's Nyttårsbord lineup while the Christmas theme is on:
// drinks as players, fed through the normal lineup components.
import type { PlayerWithStats } from "@/types/supabase"
import type { MatchHeader } from "@/components/lineup-match-header"

// A player that is a drink: its picture stands on the card in place of the
// player silhouette (see PlayerPitchCard).
// card_name, when set, is the shorter name shown on the card itself.
export type DrinkPlayer = PlayerWithStats & { drink_image: string; card_name?: string }

const DRINKS = "/images/christmas/drinks"

// Names use non-breaking spaces: cards show only a name's last word
// (formatShortPlayerName), and these should show whole.
const whole = (name: string) => name.replace(/ /g, "\u00A0")

type WorkRate = "Low" | "Medium" | "High"

// Main six stats; the detailed ones follow from them.
function drink(
  id: number,
  name: string,
  position: string,
  rating: number,
  image: string,
  [pace, shooting, passing, dribbling, defending, physical]: number[],
  // Weak foot and skill moves (1-5 stars), attacking and defensive work rate.
  [weakFoot, skillMoves, attackingWorkRate, defensiveWorkRate]: [number, number, WorkRate, WorkRate],
): DrinkPlayer {
  const now = new Date().toISOString()
  return {
    id,
    name: whole(name),
    position,
    natural_position: position,
    rating,
    image_url: image,
    drink_image: image,
    nationality: "Norway",
    club: "FK Hånd til Munn",
    created_at: now,
    updated_at: now,
    shirt_number: null,
    weak_foot: weakFoot,
    skill_moves: skillMoves,
    attacking_work_rate: attackingWorkRate,
    defensive_work_rate: defensiveWorkRate,
    nickname: null,
    alternate_positions: null,
    specialties: null,
    is_icon: false,
    stats: {
      pace,
      shooting,
      passing,
      dribbling,
      defending,
      physical,
      acceleration: pace,
      sprint_speed: pace,
      positioning: shooting,
      finishing: shooting,
      shot_power: shooting,
      long_shots: shooting,
      vision: passing,
      crossing: passing,
      free_kick: passing,
      short_passing: passing,
      long_passing: passing,
      curve: dribbling,
      agility: dribbling,
      balance: Math.max(20, dribbling - 40),
      reactions: dribbling,
      ball_control: dribbling,
      composure: Math.max(20, physical - 30),
      interceptions: defending,
      heading_accuracy: defending,
      marking: defending,
      standing_tackle: defending,
      sliding_tackle: defending,
      jumping: physical,
      stamina: physical,
      strength: physical,
      aggression: physical,
    },
  } as DrinkPlayer
}

const bareOl = (id: number, position: string, rating: number, defensive: boolean) => ({
  ...drink(id, "Bare Øl", position, rating, `${DRINKS}/bare-ol.webp`, defensive ? [70, 60, 82, 74, 90, 88] : [76, 72, 90, 84, 72, 84],
    defensive ? [3, 2, "Low", "High"] : [4, 3, "High", "Medium"]),
  shirt_number: 101,
})

// In formation order for 4-4-2 (utils/formations.ts): GK, RB, CB, CB, LB, RM, CM, CM, LM, ST, ST.
export const NYTTARSBORD_STARTING: DrinkPlayer[] = [
  {
    ...drink(-1, "Tequila Sierra Blanco", "GK", 75, `${DRINKS}/sierra-tequila.webp`, [40, 30, 70, 60, 92, 95], [2, 1, "High", "Low"]),
    card_name: whole("Tequila Sierra"),
    nationality: "Mexico",
    shirt_number: 666,
  },
  bareOl(-2, "RB", 85, true),
  bareOl(-3, "CB", 85, true),
  bareOl(-4, "CB", 85, true),
  bareOl(-5, "LB", 85, true),
  bareOl(-6, "RM", 85, false),
  bareOl(-7, "CM", 85, false),
  bareOl(-8, "CM", 85, false),
  bareOl(-9, "LM", 85, false),
  { ...drink(-10, "Hard Seltzer", "ST", 89, `${DRINKS}/hard-seltzer-iste.webp`, [92, 93, 78, 88, 35, 70], [4, 4, "High", "Low"]), shirt_number: 1 },
  { ...drink(-11, "Crush", "ST", 93, `${DRINKS}/crush.webp`, [88, 86, 74, 90, 30, 62], [3, 5, "High", "Low"]), shirt_number: 21, nationality: "Jamaica" },
]

export const NYTTARSBORD_SUBSTITUTES: DrinkPlayer[] = [
  {
    ...drink(-12, "Seidel 6-pack", "CM", 95, `${DRINKS}/seidel-6-pack.webp`, [60, 80, 95, 80, 85, 99], [5, 5, "High", "High"]),
    shirt_number: 112,
  },
]

// 30 January after this season: next year's while we're in the autumn.
function nyttarsbordIsoDate() {
  const now = new Date()
  const year = now.getMonth() >= 6 ? now.getFullYear() + 1 : now.getFullYear()
  return `${year}-01-30`
}

export function nyttarsbordMatchHeader(): MatchHeader {
  return {
    home: { id: 1, name: "FK Hånd til Munn", logo_url: null },
    away: { id: -1, name: "Nyttårsbordet", logo_url: "/images/christmas/nyttarsbord-logo.svg" },
    date: nyttarsbordIsoDate(),
    time: "18:00",
  }
}
