import { NextRequest, NextResponse } from "next/server"
import { clearAdminSession } from "@/lib/admin-auth"

export const runtime = "nodejs"

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin")
  const host = (request.headers.get("x-forwarded-host") || request.headers.get("host") || "")
    .split(",")[0]
    .trim()

  if (!origin || !host) return false

  try {
    return new URL(origin).host.toLowerCase() === host.toLowerCase()
  } catch {
    return false
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 })
  }

  try {
    await clearAdminSession()
  } catch {
    // The cookie is cleared in a finally block; server-side revocation is retried by expiry.
  }

  return NextResponse.redirect(new URL("/admin/login", request.url), { status: 303 })
}
