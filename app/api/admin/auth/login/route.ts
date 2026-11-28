import { NextRequest, NextResponse } from "next/server"
import { createAdminSession, getBootstrapAdmin, verifyAdminPassword } from "@/lib/admin-auth"

export const runtime = "nodejs"

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin")
  const forwardedHost = request.headers.get("x-forwarded-host")
  const host = forwardedHost || request.headers.get("host")
  if (!origin || !host) return false

  try {
    return new URL(origin).host === host
  } catch {
    return false
  }
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ error: "Requête non autorisée." }, { status: 403 })
  }

  const contentLength = Number(request.headers.get("content-length") || 0)
  if (contentLength > 4_096) {
    return NextResponse.json({ error: "Requête trop volumineuse." }, { status: 413 })
  }

  const contentType = request.headers.get("content-type") || ""
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ error: "Format invalide." }, { status: 415 })
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 })
  }

  if (
    !body ||
    typeof body !== "object" ||
    !("email" in body) ||
    !("password" in body) ||
    typeof body.email !== "string" ||
    typeof body.password !== "string" ||
    body.email.length > 254 ||
    body.password.length > 1_024
  ) {
    return NextResponse.json({ error: "Identifiants invalides." }, { status: 400 })
  }

  try {
    const admin = getBootstrapAdmin()
    const email = body.email.trim().toLowerCase()
    const validEmail = email === admin.email
    const validPassword = await verifyAdminPassword(body.password, admin.passwordHash)

    if (!validEmail || !validPassword) {
      return NextResponse.json({ error: "Adresse e-mail ou mot de passe incorrect." }, { status: 401 })
    }

    await createAdminSession(admin.email, admin.role)
    return NextResponse.json({ ok: true, redirectTo: "/admin" })
  } catch (error) {
    console.error("Admin authentication is not configured.", error instanceof Error ? error.message : "Unknown error")
    return NextResponse.json({ error: "L'accès administrateur n'est pas encore configuré." }, { status: 503 })
  }
}
