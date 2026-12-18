import "server-only"

import { createHash, createHmac, randomBytes, scrypt as nodeScrypt, timingSafeEqual } from "node:crypto"
import { promisify } from "node:util"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import type { NextRequest } from "next/server"
import { prisma } from "@/lib/prisma"

const scrypt = promisify(nodeScrypt)
const COOKIE_NAME = process.env.NODE_ENV === "production" ? "__Host-upklev-admin" : "upklev-admin"
const SESSION_TTL_MS = 8 * 60 * 60 * 1_000
const MAX_FAILED_LOGINS = 5
const LOCK_DURATION_MS = 15 * 60 * 1_000
const DUMMY_PASSWORD_HASH = `scrypt$${Buffer.alloc(16).toString("base64url")}$${Buffer.alloc(64).toString("base64url")}`

export const ADMIN_ROLES = ["SUPER_ADMIN", "ADMISSIONS", "ACADEMICS", "EDITOR"] as const
export type AdminRole = (typeof ADMIN_ROLES)[number]

export type AdminIdentity = {
  id: string
  email: string
  displayName: string
  role: AdminRole
}

function getAuthSecret() {
  const secret = process.env.AUTH_SECRET
  if (!secret || Buffer.byteLength(secret, "utf8") < 32) {
    throw new Error("AUTH_SECRET must contain at least 32 characters.")
  }
  return secret
}

function digestToken(token: string) {
  return createHash("sha256").update(token).digest("hex")
}

function hashMetadata(value: string | null) {
  if (!value) return null
  return createHmac("sha256", getAuthSecret()).update(value).digest("hex")
}

export async function verifyAdminPassword(password: string, encodedHash: string) {
  const [algorithm, salt, expected, extra] = encodedHash.split("$")
  if (algorithm !== "scrypt" || !salt || !expected || extra) return false

  try {
    const saltBytes = Buffer.from(salt, "base64url")
    const expectedBytes = Buffer.from(expected, "base64url")
    if (saltBytes.length !== 16 || expectedBytes.length !== 64) return false
    const actual = (await scrypt(password, saltBytes, 64)) as Buffer
    return timingSafeEqual(actual, expectedBytes)
  } catch {
    return false
  }
}

export async function verifyLoginPassword(password: string, passwordHash: string | null) {
  // Perform the same expensive operation for unknown users to reduce email enumeration.
  return verifyAdminPassword(password, passwordHash || DUMMY_PASSWORD_HASH)
}

export async function createAdminSession(
  admin: AdminIdentity,
  expectedPasswordHash: string,
  request: NextRequest,
) {
  const token = randomBytes(32).toString("base64url")
  const now = new Date()
  const expiresAt = new Date(now.getTime() + SESSION_TTL_MS)
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null
  const userAgent = request.headers.get("user-agent")

  const created = await prisma.$transaction(async (tx) => {
    // Re-check account state and password version atomically after scrypt verification.
    // A concurrent lock, disable, or password change must win over this login.
    const account = await tx.adminUser.updateMany({
      where: {
        id: admin.id,
        isActive: true,
        passwordHash: expectedPasswordHash,
        OR: [{ lockedUntil: null }, { lockedUntil: { lte: now } }],
      },
      data: { failedLoginCount: 0, lockedUntil: null, lastLoginAt: now },
    })

    if (account.count !== 1) return false

    await tx.adminSession.create({
      data: {
        tokenHash: digestToken(token),
        adminUserId: admin.id,
        expiresAt,
        ipHash: hashMetadata(forwardedFor),
        userAgentHash: hashMetadata(userAgent),
      },
    })

    await tx.auditLog.create({
      data: {
        action: "LOGIN",
        entityType: "AdminUser",
        entityId: admin.id,
        actorId: admin.id,
        metadata: { success: true, sessionCreated: true },
        ipHash: hashMetadata(forwardedFor),
      },
    })

    return true
  })

  if (!created) return false

  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: Math.floor(SESSION_TTL_MS / 1_000),
  })

  return true
}

export async function clearAdminSession() {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value

  try {
    if (token) {
      await prisma.adminSession.updateMany({
        where: { tokenHash: digestToken(token), revokedAt: null },
        data: { revokedAt: new Date() },
      })
    }
  } finally {
    cookieStore.delete(COOKIE_NAME)
  }
}

export async function getAdminSession(): Promise<AdminIdentity | null> {
  const token = (await cookies()).get(COOKIE_NAME)?.value
  if (!token || token.length > 128) return null

  try {
    const session = await prisma.adminSession.findUnique({
      where: { tokenHash: digestToken(token) },
      include: { adminUser: true },
    })

    if (
      !session ||
      session.revokedAt ||
      session.expiresAt <= new Date() ||
      !session.adminUser.isActive
    ) return null

    return {
      id: session.adminUser.id,
      email: session.adminUser.email,
      displayName: session.adminUser.displayName,
      role: session.adminUser.role,
    }
  } catch {
    // Fail closed: database errors must never turn into an authenticated session.
    return null
  }
}

export async function requireAdmin() {
  const session = await getAdminSession()
  if (!session) redirect("/admin/login")
  return session
}

export async function requireAdminRole(allowedRoles: AdminRole[]) {
  const session = await requireAdmin()
  if (!allowedRoles.includes(session.role)) redirect("/admin")
  return session
}

export async function recordFailedAdminLogin(adminId: string, request: NextRequest) {
  const now = new Date()
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || null

  await prisma.$transaction(async (tx) => {
    const updated = await tx.adminUser.update({
      where: { id: adminId },
      data: { failedLoginCount: { increment: 1 } },
      select: { id: true, failedLoginCount: true },
    })

    const locked = updated.failedLoginCount >= MAX_FAILED_LOGINS
    if (locked) {
      await tx.adminUser.update({
        where: { id: adminId },
        data: { lockedUntil: new Date(now.getTime() + LOCK_DURATION_MS) },
      })
      await tx.adminSession.updateMany({
        where: { adminUserId: adminId, revokedAt: null },
        data: { revokedAt: now },
      })
    }

    await tx.auditLog.create({
      data: {
        action: locked ? "ACCOUNT_LOCK" : "LOGIN",
        entityType: "AdminUser",
        entityId: adminId,
        actorId: adminId,
        metadata: { success: false, locked },
        ipHash: hashMetadata(forwardedFor),
      },
    })
  })
}
