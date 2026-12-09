// Decorations for the empty space either side of a light section: soft
// blurred lights drifting up on both sides, and optionally a pine branch
// reaching in from one edge with baubles swaying on strings and little lights.
// Shown on wide screens only, where the side space exists. Put it inside a
// relatively positioned section.

type Bauble = {
  at: number
  drop: number
  r: number
  color: string
  delay: number
}

// Points along the branch: it starts at the screen edge (x = 0) and curves in.
const BRANCH_LEN = 260
function branchPoint(t: number) {
  // Quadratic curve from (0, 30) through control (120, 0) to (260, 46)
  const x = 2 * (1 - t) * t * 120 + t * t * BRANCH_LEN
  const y = (1 - t) ** 2 * 30 + t * t * 46
  return { x, y }
}

function PineBranch({ baubles, flip = false }: { baubles: Bauble[]; flip?: boolean }) {
  // Two layers of needles along the twig, darker underneath, so it looks full.
  const needles = [0, 1].flatMap((layer) =>
    Array.from({ length: 64 }, (_, i) => {
      const t = i / 63
      const { x, y } = branchPoint(t)
      const len = (layer ? 26 : 32) - t * 14
      const side = i % 2 ? 1 : -1
      const angle = side * (50 + ((i * 7) % 4) * 7 + layer * 10) * (Math.PI / 180)
      return {
        x1: x,
        y1: y,
        x2: x + Math.cos(angle) * len * 0.45 + len * 0.4,
        y2: y + Math.sin(angle) * len,
        shade: layer ? ["#2e7d32", "#388e3c", "#2b6f30"][i % 3] : ["#14451a", "#1b5e20", "#0f3a15"][i % 3],
        width: layer ? 3 : 4,
      }
    }),
  )
  const lights = [0.18, 0.36, 0.55, 0.72, 0.9].map((t, i) => ({
    ...branchPoint(t),
    color: ["#ffd21f", "#f2283c", "#ffd21f", "#2a8cf0", "#ffd21f"][i],
  }))

  return (
    <svg
      viewBox={`0 -20 ${BRANCH_LEN + 20} 190`}
      className={`h-auto w-full overflow-visible ${flip ? "-scale-x-100" : ""}`}
      aria-hidden="true"
    >
      {/* Strings and baubles hang from the branch and sway */}
      {baubles.map((b, i) => {
        const p = branchPoint(b.at)
        return (
          <g
            key={i}
            className="ornament-swing"
            style={{
              transformOrigin: `${p.x}px ${p.y}px`,
              transformBox: "view-box",
              animationDelay: `${b.delay}s`,
              animationDuration: `${3 + i * 0.6}s`,
            }}
          >
            <line x1={p.x} y1={p.y} x2={p.x} y2={p.y + b.drop} stroke="#b8902a" strokeWidth="1" />
            <rect x={p.x - 3} y={p.y + b.drop - 2} width="6" height="5" rx="1" fill="#c9a24a" />
            <circle cx={p.x} cy={p.y + b.drop + 3 + b.r} r={b.r} fill={b.color} />
            <circle cx={p.x - b.r * 0.35} cy={p.y + b.drop + 3 + b.r * 0.6} r={b.r * 0.28} fill="#fff" opacity="0.55" />
          </g>
        )
      })}
      {/* Twig */}
      <path d="M0 30 Q 120 0 260 46" fill="none" stroke="#5d4030" strokeWidth="5" strokeLinecap="round" />
      {needles.map((n, i) => (
        <line
          key={i}
          x1={n.x1}
          y1={n.y1}
          x2={n.x2}
          y2={n.y2}
          stroke={n.shade}
          strokeWidth={n.width}
          strokeLinecap="round"
        />
      ))}
      {/* Little lights on the branch */}
      {lights.map((l, i) => (
        <circle
          key={i}
          cx={l.x}
          cy={l.y + 2}
          r="3.5"
          fill={l.color}
          className="side-twinkle"
          style={{ animationDelay: `${i * 0.45}s`, color: l.color }}
        />
      ))}
    </svg>
  )
}

const LEFT_BAUBLES: Bauble[] = [
  { at: 0.42, drop: 34, r: 14, color: "#c62828", delay: 0 },
  { at: 0.68, drop: 66, r: 12, color: "#D4AF37", delay: 0.7 },
  { at: 0.9, drop: 24, r: 10, color: "#1f6b3a", delay: 1.3 },
]
const RIGHT_BAUBLES: Bauble[] = [
  { at: 0.5, drop: 16, r: 12, color: "#D4AF37", delay: 0.4 },
  { at: 0.78, drop: 28, r: 15, color: "#c62828", delay: 1.1 },
]

// Fixed positions so server and client render the same.
const GLOWS = [
  { left: 18, top: 62, size: 22, color: "#D4AF37", dur: 14, delay: 0 },
  { left: 58, top: 78, size: 14, color: "#e53935", dur: 18, delay: 3 },
  { left: 34, top: 88, size: 30, color: "#D4AF37", dur: 20, delay: 6 },
  { left: 72, top: 54, size: 16, color: "#2e7d32", dur: 16, delay: 9 },
  { left: 46, top: 70, size: 12, color: "#e53935", dur: 12, delay: 2 },
]

function Glows({ mirror = false }: { mirror?: boolean }) {
  return (
    <>
      {GLOWS.map((g, i) => (
        <span
          key={i}
          className="side-glow absolute rounded-full"
          style={{
            left: `${mirror ? 100 - g.left : g.left}%`,
            top: `${g.top}%`,
            width: g.size,
            height: g.size,
            backgroundColor: g.color,
            animationDuration: `${g.dur}s`,
            animationDelay: `${g.delay}s`,
          }}
        />
      ))}
    </>
  )
}

// One branch per section, from the left or right edge, reaching past the
// side space and over the edge of the content. It sits above the content
// (clicks pass through); the drifting lights stay behind it on both sides.
export function SideDecor({
  side = "left",
  top = "top-10",
  branch = true,
}: {
  side?: "left" | "right"
  top?: string
  branch?: boolean
}) {
  const flip = side === "right"
  return (
    <>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
        <div className="absolute inset-y-0 left-0 w-[max(0px,calc((100vw-840px)/2))] max-w-[360px]">
          <Glows />
        </div>
        <div className="absolute inset-y-0 right-0 w-[max(0px,calc((100vw-840px)/2))] max-w-[360px]">
          <Glows mirror />
        </div>
      </div>
      {branch && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute z-10 hidden lg:block ${top} ${flip ? "right-0" : "left-0"} w-[calc((100vw-840px)/2+120px)] max-w-[500px]`}
        >
          <PineBranch baubles={flip ? RIGHT_BAUBLES : LEFT_BAUBLES} flip={flip} />
        </div>
      )}
    </>
  )
}
