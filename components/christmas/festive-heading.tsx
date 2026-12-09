// Section headings for the Christmas theme.

// A wooden sign hanging on two ropes, with snow piled on top.
export function SignHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-12 flex justify-center">
      <div className="sign-sway relative pt-8">
        {/* Ropes */}
        <span aria-hidden="true" className="absolute left-[18%] top-0 h-9 w-[2px] -rotate-6 bg-[#7a5a3a]" />
        <span aria-hidden="true" className="absolute right-[18%] top-0 h-9 w-[2px] rotate-6 bg-[#7a5a3a]" />
        <h2
          className="relative rounded-md border-[3px] border-[#5d3a1a] px-6 py-3 text-2xl font-bold text-[#fff6e0] shadow-[0_6px_14px_rgba(0,0,0,0.25)] sm:px-8 sm:text-3xl"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, rgba(0,0,0,0.12) 0 2px, transparent 2px 14px), linear-gradient(180deg, #9c6a37, #7a4c22)",
            textShadow: "0 2px 0 rgba(0,0,0,0.35)",
          }}
        >
          {/* Snow on the top edge */}
          <svg
            viewBox="0 0 200 16"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute -top-3 left-[-4px] h-4 w-[calc(100%+8px)]"
          >
            <path
              d="M0 14 C 6 4, 18 2, 26 8 C 34 0, 52 0, 60 7 C 70 1, 86 2, 92 9 C 102 2, 120 1, 128 8 C 138 0, 156 2, 162 8 C 172 2, 190 3, 200 12 L200 16 L0 16 Z"
              fill="#fff"
            />
          </svg>
          {children}
        </h2>
      </div>
    </div>
  )
}

const LIGHT_COLORS = ["#f2283c", "#ffd21f", "#1fc95a", "#2a8cf0", "#ff7ad9"]
const LIGHT_BULBS = 9

// Height of the wire "M0 2 Q 45 22 90 10 T 180 4" (viewBox 180 x 24) at a point 0..1 across.
function wireY(t: number) {
  const q = (a: number, b: number, c: number, u: number) => (1 - u) ** 2 * a + 2 * u * (1 - u) * b + u ** 2 * c
  return t < 0.5 ? q(2, 22, 10, t * 2) : q(10, -2, 4, (t - 0.5) * 2)
}

// Gold title with a string of lights draped under it.
// `light` for a light background: a deeper gold that stays readable there.
export function LightsHeading({
  children,
  className = "mb-12",
  light = false,
}: {
  children: React.ReactNode
  className?: string
  light?: boolean
}) {
  const color = light
    ? "text-[#9a7414] [text-shadow:0_1px_0_rgba(255,255,255,0.6)]"
    : "text-[#D4AF37] [text-shadow:0_0_18px_rgba(212,175,55,0.35)]"
  return (
    <div className={`flex justify-center ${className}`}>
      <div className="relative px-2 pb-7">
        <h2 className={`text-center text-3xl font-bold ${color}`}>
          {children}
        </h2>
        <div aria-hidden="true" className="absolute inset-x-[-48px] bottom-0 h-6">
          <svg viewBox="0 0 180 24" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
            <path d="M0 2 Q 45 22 90 10 T 180 4" fill="none" stroke="#4b5a40" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
          {Array.from({ length: LIGHT_BULBS }, (_, i) => {
            const t = (i + 0.5) / LIGHT_BULBS
            const color = LIGHT_COLORS[i % LIGHT_COLORS.length]
            return (
              <span
                key={i}
                className="christmas-bulb absolute h-[11px] w-[7px] rounded-[45%_45%_50%_50%/35%_35%_65%_65%]"
                style={{
                  left: `calc(${(t * 100).toFixed(2)}% - 3.5px)`,
                  top: `${((wireY(t) / 24) * 100).toFixed(2)}%`,
                  color,
                  backgroundColor: color,
                  animationDelay: `${(i % 4) * 0.4}s`,
                }}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}
