// A little snowman standing on the snow at the top of the footer.
export function Snowman({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 110" aria-hidden="true" className={`pointer-events-none ${className}`}>
      {/* Hat */}
      <rect x="27" y="4" width="26" height="20" rx="2" fill="#1b1b1b" />
      <rect x="20" y="22" width="40" height="5" rx="2" fill="#1b1b1b" />
      <rect x="27" y="17" width="26" height="4" fill="#c62828" />
      {/* Body */}
      <circle cx="40" cy="85" r="24" fill="#fff" stroke="#c9d6e3" strokeWidth="1.5" />
      <circle cx="40" cy="50" r="17" fill="#fff" stroke="#c9d6e3" strokeWidth="1.5" />
      <circle cx="40" cy="38" r="12" fill="#fff" stroke="#c9d6e3" strokeWidth="1.5" />
      {/* Face */}
      <circle cx="35.5" cy="35" r="1.6" fill="#1b1b1b" />
      <circle cx="44.5" cy="35" r="1.6" fill="#1b1b1b" />
      <path d="M40 38.5 L52 41 L40 41.5 Z" fill="#f57c00" />
      <path d="M35 43 Q40 46 45 43" stroke="#1b1b1b" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      {/* Scarf in club gold */}
      <path d="M27 47 Q40 53 53 47 L53 52 Q40 58 27 52 Z" fill="#D4AF37" />
      <path d="M46 52 L50 66 L44 66 L42 54 Z" fill="#b8902a" />
      {/* Buttons */}
      <circle cx="40" cy="60" r="1.8" fill="#1b1b1b" />
      <circle cx="40" cy="76" r="2" fill="#1b1b1b" />
      <circle cx="40" cy="88" r="2" fill="#1b1b1b" />
      {/* Stick arms, one waving */}
      <path d="M24 55 L8 46 M13 49 L9 42" stroke="#5d4037" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <g className="snowman-wave" style={{ transformOrigin: "56px 55px" }}>
        <path d="M56 55 L73 44 M68 47 L71 40" stroke="#5d4037" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  )
}
