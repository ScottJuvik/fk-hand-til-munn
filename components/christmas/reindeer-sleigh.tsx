// Santa's sleigh and reindeer flying across the sky of the hero now and then.
function Reindeer({ x, delay, lead = false }: { x: number; delay: number; lead?: boolean }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <g className="reindeer-gallop" style={{ animationDelay: `${delay}s` }}>
        <ellipse cx="28" cy="22" rx="16" ry="7" />
        <path d="M38 19 L47 9 L53 9 L56 12 L50 14 L45 24 Z" />
        <path d="M12 20 L7 17 L11 23 Z" />
        <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M18 26 L10 33" />
          <path d="M22 27 L15 35" />
          <path d="M35 27 L44 33" />
          <path d="M39 25 L48 30" />
        </g>
        <g stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none">
          <path d="M48 9 L45 1 M46.5 5 L42 3" />
          <path d="M51 9 L53 1 M52 5 L57 3" />
        </g>
        {lead && <circle cx="56.5" cy="12" r="2.4" fill="#ff3b30" className="rudolph-nose" />}
      </g>
    </g>
  )
}

export function ReindeerSleigh() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-[9%] h-[120px] overflow-hidden motion-reduce:hidden"
    >
      <div className="sleigh-flight absolute left-0 top-0 w-[clamp(240px,30vw,440px)]">
        <svg viewBox="0 0 330 60" className="w-full text-[#D4AF37] drop-shadow-[0_0_6px_rgba(255,236,170,0.7)]" fill="currentColor">
          {/* Reins */}
          <path d="M70 30 L 290 16" stroke="currentColor" strokeWidth="0.8" fill="none" opacity="0.7" />
          {/* Sleigh with Santa */}
          <g transform="translate(0 6)">
            <path d="M6 30 C 6 40, 14 44, 26 44 L 62 44 C 70 44, 74 38, 74 30 L 66 30 C 64 34, 60 36, 56 36 L 20 36 C 14 36, 12 32, 12 28 Z" />
            <path d="M2 48 L 70 48 C 76 48, 80 44, 80 40" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <path d="M22 44 L 22 48 M 56 44 L 56 48" stroke="currentColor" strokeWidth="2" />
            {/* Santa */}
            <path d="M30 36 C 30 22, 36 16, 44 16 C 52 16, 56 24, 56 36 Z" />
            <circle cx="46" cy="12" r="6" />
            <path d="M40 9 C 42 1, 50 -1, 56 4 L 52 8 Z" fill="#c62828" />
            {/* Sack of presents */}
            <path d="M12 30 C 10 20, 16 14, 24 16 C 30 18, 30 26, 28 32 Z" />
          </g>
          <Reindeer x={88} delay={0} />
          <Reindeer x={148} delay={0.12} />
          <Reindeer x={208} delay={0.24} />
          <Reindeer x={268} delay={0.36} lead />
        </svg>
      </div>
    </div>
  )
}
