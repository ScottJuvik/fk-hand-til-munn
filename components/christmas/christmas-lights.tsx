// A string of blinking bulbs hanging from the bottom edge of the navbar.
const COLORS = ["#f2283c", "#ffd21f", "#1fc95a", "#2a8cf0", "#D4AF37"]
const BULBS = 36

export function ChristmasLights() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full h-7 overflow-visible">
      {/* The wire, sagging between bulbs */}
      <svg className="absolute inset-x-0 top-0 h-3.5 w-full" preserveAspectRatio="none" viewBox={`0 0 ${BULBS * 10} 12`}>
        <path
          d={Array.from({ length: BULBS }, (_, i) => `Q ${i * 10 + 5} 9 ${i * 10 + 10} 0`).reduce((d, s) => `${d} ${s}`, "M 0 0")}
          fill="none"
          stroke="#26321f"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="absolute inset-x-0 top-0 flex justify-around">
        {Array.from({ length: BULBS }, (_, i) => {
          const color = COLORS[i % COLORS.length]
          return (
            <span key={i} className={`mt-[6px] flex-col items-center ${i % 2 ? "hidden sm:flex" : "flex"}`}>
              <span className="h-[3px] w-[5px] rounded-[1px] bg-[#3a3d30]" />
              <span
                className="christmas-bulb h-[13px] w-[8px] rounded-[45%_45%_50%_50%/35%_35%_65%_65%]"
                style={{
                  color,
                  backgroundColor: color,
                  backgroundImage: "radial-gradient(circle at 35% 30%, rgba(255,255,255,0.8) 0 12%, transparent 45%)",
                  animationDelay: `${(i % 7) * 0.3}s`,
                }}
              />
            </span>
          )
        })}
      </div>
    </div>
  )
}
