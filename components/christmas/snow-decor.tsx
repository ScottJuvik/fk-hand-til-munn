// A layer of snow resting on the top edge of a card. Put it inside a
// relatively positioned card.
export function SnowCap({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 18"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute -top-2 left-0 h-4 w-full ${className}`}
    >
      <path
        d="M0 10 C 8 2, 22 0, 32 6 C 44 -1, 62 1, 70 8 C 82 2, 98 1, 106 9 C 118 1, 136 0, 146 7 C 158 1, 176 2, 186 7 C 192 4, 198 5, 200 8 V18 H0 Z"
        fill="#fff"
      />
    </svg>
  )
}

// Icicles hanging from the top edge of a card.
export function Icicles({ className = "" }: { className?: string }) {
  const lengths = [10, 18, 8, 14, 22, 9, 16, 12, 20, 8, 15, 11]
  return (
    <svg
      viewBox="0 0 240 24"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 top-0 h-5 w-full ${className}`}
    >
      <rect width="240" height="3" fill="#e6f4ff" opacity="0.9" />
      {lengths.map((len, i) => {
        const x = 8 + i * 20
        return <path key={i} d={`M${x - 4} 2 L${x} ${len} L${x + 4} 2 Z`} fill="#dff1ff" opacity="0.85" />
      })}
    </svg>
  )
}

// Snow piled up inside a card, rising diagonally into one corner like a
// drift blown against a wall. `peak` is how high it reaches in the corner,
// as a share of the card's height. Put it inside a relatively positioned card.
export function SnowRamp({ peak = 0.5, flip = false }: { peak?: number; flip?: boolean }) {
  // viewBox 100 x 100, stretched to the card. Low and flat on one side,
  // curving up into the corner on the other.
  const top = 100 - peak * 100
  const lift = (98 - top) * 0.3
  const d = `M0 100 L0 98 C 45 98, 72 ${(98 - lift).toFixed(1)}, 100 ${top} L100 100 Z`
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={`absolute inset-0 h-full w-full ${flip ? "-scale-x-100" : ""}`}>
        <defs>
          <linearGradient id="snow-ramp" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#cfdcea" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <path d={d} fill="url(#snow-ramp)" />
        <path d={d.replace(/ L100 100 Z$/, "")} fill="none" stroke="#a9c4de" strokeWidth="0.8" vectorEffect="non-scaling-stroke" opacity="0.7" />
      </svg>
    </div>
  )
}
