"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Eye, EyeOff, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getNyttarsbordState } from "@/actions/public-data"
import { useToast } from "@/hooks/use-toast"

// On /admin/lineups: reveals or hides the Nyttårsbord card on the home page
// and the Nyttårsbord lineup on /lineup. While hidden the home page shows a
// "coming soon" card; the preview link still shows the lineup to admins.
export function NyttarsbordToggle() {
  const { toast } = useToast()
  const [revealed, setRevealed] = useState<boolean | null>(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    getNyttarsbordState()
      .then((state) => setRevealed(state.revealed))
      .catch(() => setRevealed(false))
  }, [])

  const toggle = async () => {
    if (revealed === null) return
    setSaving(true)
    try {
      const response = await fetch("/api/settings/nyttarsbord", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ revealed: !revealed }),
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.error || "Failed to save setting")
      setRevealed(data.revealed)
      toast({ title: data.revealed ? "Nyttårsbord revealed" : "Nyttårsbord hidden" })
    } catch (error) {
      toast({ title: "Couldn't save", description: error instanceof Error ? error.message : undefined, variant: "destructive" })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="mb-6 flex flex-col gap-3 rounded-lg border bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-2">
          <h2 className="font-semibold">Nyttårsbord lineup</h2>
          {revealed !== null && (
            <span
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${revealed ? "bg-green-100 text-green-800" : "bg-gray-200 text-gray-700"}`}
            >
              {revealed ? "Revealed" : "Hidden"}
            </span>
          )}
        </div>
        <p className="mt-1 text-sm text-gray-600">
          {revealed
            ? "Everyone can see the Nyttårsbord card on the home page and the drinks lineup."
            : "The home page shows a coming soon card. Only you can see the lineup, through the preview."}
        </p>
      </div>
      <div className="flex shrink-0 gap-2">
        <Button variant="outline" asChild>
          <Link href="/lineup?preview=nyttarsbord" target="_blank">
            <ExternalLink className="mr-2 h-4 w-4" />
            Preview
          </Link>
        </Button>
        <Button onClick={toggle} disabled={revealed === null || saving}>
          {revealed ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
          {revealed ? "Hide" : "Reveal"}
        </Button>
      </div>
    </div>
  )
}
