import { NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import {
  createAdminSession,
  recordFailedAdminLogin,
  verifyLoginPassword,
} from "@/lib/admin-auth"

export const runtime = "nodejs"

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin")
  const forwardedHost = request.headers.get("x-forwarded-host")
  const host = (forwardedHost || request.headers.get("host") || "").split(",")[0].trim()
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

  const contentType = request.headers.get("content-type") || ""
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return NextResponse.json({ error: "Format invalide." }, { status: 415 })
  }

  const contentLength = Number(request.headers.get("content-length") || 0)
  if (contentLength > 4_096) {
    return NextResponse.json({ error: "Requête trop volumineuse." }, { status: 413 })
  }

  let rawBody: string
  try {
    rawBody = await request.text()
    if (Buffer.byteLength(rawBody, "utf8") > 4_096) {
      return NextResponse.json({ error: "Requête trop volumineuse." }, { status: 413 })
    }
  } catch {
    return NextResponse.json({ error: "Données invalides." }, { status: 400 })
  }

  let body: unknown
  try {
    body = JSON.parse(rawBody)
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
    body.password.length < 1 ||
    body.password.length > 1_024
  ) {
    return NextResponse.json({ error: "Identifiants invalides." }, { status: 400 })
  }

  try {
    const email = body.email.trim().toLowerCase()
    const admin = await prisma.adminUser.findUnique({ where: { email } })
    const now = new Date()

    if (admin?.lockedUntil && admin.lockedUntil > now) {
      await verifyLoginPassword(body.password, admin.passwordHash)
      return NextResponse.json(
        { error: "Adresse e-mail ou mot de passe incorrect." },
        { status: 401 },
      )
    }

    if (admin?.lockedUntil && admin.lockedUntil <= now) {
      await prisma.$transaction([
        prisma.adminUser.update({
          where: { id: admin.id },
          data: { failedLoginCount: 0, lockedUntil: null },
        }),
        prisma.auditLog.create({
          data: {
            action: "ACCOUNT_UNLOCK",
            entityType: "AdminUser",
            entityId: admin.id,
            actorId: admin.id,
            metadata: { reason: "lock_expired" },
          },
        }),
      ])
      admin.failedLoginCount = 0
      admin.lockedUntil = null
    }

    const validPassword = await verifyLoginPassword(body.password, admin?.passwordHash ?? null)
    if (!admin || !admin.isActive || !admin.passwordHash || !validPassword) {
      if (admin?.isActive) {
        await recordFailedAdminLogin(admin.id, request)
      }
      return NextResponse.json(
        { error: "Adresse e-mail ou mot de passe incorrect." },
        { status: 401 },
      )
    }

    const identity = {
      id: admin.id,
      email: admin.email,
      displayName: admin.displayName,
      role: admin.role,
    }

    const sessionCreated = await createAdminSession(identity, admin.passwordHash, request)
    if (!sessionCreated) {
      return NextResponse.json(
        { error: "Adresse e-mail ou mot de passe incorrect." },
        { status: 401 },
      )
    }

    return NextResponse.json({ ok: true, redirectTo: "/admin" })
  } catch {
    return NextResponse.json(
      { error: "Le service d'authentification est momentanément indisponible." },
      { status: 503 },
    )
  }
}
