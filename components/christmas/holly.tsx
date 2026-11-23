// A small holly sprig to sit beside section headings.
export function Holly({ className = "", flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 48 32"
      aria-hidden="true"
      className={`inline-block h-6 w-9 shrink-0 ${flip ? "-scale-x-100" : ""} ${className}`}
    >
      <path d="M24 18 C 18 8, 8 6, 2 10 C 6 12, 5 16, 8 18 C 10 16, 14 17, 15 20 C 18 18, 21 19, 24 18 Z" fill="#2e7d32" />
      <path d="M24 18 C 30 8, 40 6, 46 10 C 42 12, 43 16, 40 18 C 38 16, 34 17, 33 20 C 30 18, 27 19, 24 18 Z" fill="#1b5e20" />
      <circle cx="20" cy="21" r="3.6" fill="#c62828" />
      <circle cx="27" cy="21" r="3.6" fill="#d32f2f" />
      <circle cx="23.5" cy="26" r="3.6" fill="#b71c1c" />
      <circle cx="19" cy="20" r="1" fill="#fff" opacity="0.6" />
      <circle cx="26" cy="20" r="1" fill="#fff" opacity="0.6" />
    </svg>
  )
}
