import { NextRequest, NextResponse } from "next/server"
import { clearAdminSession } from "@/lib/admin-auth"

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin")
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host")

  if (!origin || !host || new URL(origin).host !== host) {
    return NextResponse.redirect(new URL("/admin", request.url), { status: 303 })
  }

  await clearAdminSession()
  return NextResponse.redirect(new URL("/admin/login", request.url), { status: 303 })
}
