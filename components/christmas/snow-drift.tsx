// A bank of snow lying along the top edge of whatever it's placed in
// (the parent needs `relative`). It pokes up over the section above.
export function SnowDrift({ className = "", fill = "#ffffff" }: { className?: string; fill?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-full z-10 h-6 md:h-9 ${className}`}>
      <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className="h-full w-full">
        <path
          d="M0 40 L0 26 C 60 14, 110 22, 170 18 C 240 12, 280 26, 350 22 C 420 18, 450 8, 530 12 C 600 16, 640 28, 720 22 C 790 16, 830 6, 910 12 C 980 18, 1010 26, 1080 20 C 1130 16, 1170 18, 1200 22 L1200 40 Z"
          fill={fill}
        />
        <path
          d="M0 26 C 60 14, 110 22, 170 18 C 240 12, 280 26, 350 22 C 420 18, 450 8, 530 12 C 600 16, 640 28, 720 22 C 790 16, 830 6, 910 12 C 980 18, 1010 26, 1080 20 C 1130 16, 1170 18, 1200 22"
          fill="none"
          stroke="#c9d6e3"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}
