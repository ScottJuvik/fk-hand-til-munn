import { type NextRequest, NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

// Reveals or hides the Nyttårsbord card and lineup (site_settings). Admin
// only: the middleware guards every /api route that isn't listed as public.
export async function POST(request: NextRequest) {
  try {
    const { revealed } = await request.json()
    if (typeof revealed !== "boolean") {
      return NextResponse.json({ error: "revealed must be true or false" }, { status: 400 })
    }

    const supabase = createServerSupabaseClient()
    const { error } = await supabase
      .from("site_settings")
      // Cast: the generated table types resolve to never here, as elsewhere in the project.
      .upsert({ key: "nyttarsbord_revealed", value: revealed, updated_at: new Date().toISOString() } as never)

    if (error) {
      console.error("Error saving Nyttårsbord setting:", error)
      return NextResponse.json({ error: "Failed to save setting" }, { status: 500 })
    }

    return NextResponse.json({ success: true, revealed })
  } catch (error) {
    console.error("Error saving Nyttårsbord setting:", error)
    return NextResponse.json({ error: "Failed to save setting" }, { status: 500 })
  }
}
