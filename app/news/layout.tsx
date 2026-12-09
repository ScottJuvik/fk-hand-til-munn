import type React from "react"
import type { Metadata } from "next"
import { XMAS_SKY } from "@/lib/christmas"

export const metadata: Metadata = {
  title: "News | FK Hånd til Munn",
  description: "Latest news and updates from FK Hånd til Munn football club",
}

export default function NewsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className={`min-h-screen bg-gray-50 ${XMAS_SKY}`}>
      <div className="container mx-auto px-4 py-8">{children}</div>
    </div>
  )
}
