import { NextRequest, NextResponse } from "next/server"
import { clearAdminSession } from "@/lib/admin-auth"

export const runtime = "nodejs"

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin")
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host")

  if (!origin || !host || new URL(origin).host !== host) {
    return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 })
  }

  await clearAdminSession()
  return NextResponse.json({ ok: true })
}
