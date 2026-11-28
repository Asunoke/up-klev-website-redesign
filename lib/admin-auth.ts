import "server-only"

import { createHmac, scrypt as nodeScrypt, timingSafeEqual } from "node:crypto"
import { promisify } from "node:util"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

const scrypt = promisify(nodeScrypt)
const COOKIE_NAME = process.env.NODE_ENV === "production" ? "__Host-upklev-admin" : "upklev-admin"
const SESSION_TTL_SECONDS = 60 * 60 * 8
const SESSION_AUDIENCE = "up-klev-admin"

export const ADMIN_ROLES = ["SUPER_ADMIN", "ADMISSIONS", "ACADEMICS", "EDITOR"] as const
export type AdminRole = (typeof ADMIN_ROLES)[number]

export type AdminSession = {
  sub: string
  email: string
  role: AdminRole
  aud: typeof SESSION_AUDIENCE
  iat: number
  exp: number
}

function getAuthSecret() {
  const secret = process.env.AUTH_SECRET
  if (!secret || Buffer.byteLength(secret, "utf8") < 32) {
    throw new Error("AUTH_SECRET must contain at least 32 characters.")
  }
  return secret
}

function sign(value: string) {
  return createHmac("sha256", getAuthSecret()).update(value).digest("base64url")
}

function safeEqual(left: string, right: string) {
  const a = Buffer.from(left)
  const b = Buffer.from(right)
  return a.length === b.length && timingSafeEqual(a, b)
}

export async function verifyAdminPassword(password: string, encodedHash: string) {
  const [algorithm, salt, expected] = encodedHash.split("$")
  if (algorithm !== "scrypt" || !salt || !expected) return false

  try {
    const expectedBytes = Buffer.from(expected, "base64url")
    if (expectedBytes.length !== 64) return false
    const actual = (await scrypt(password, Buffer.from(salt, "base64url"), 64)) as Buffer
    return timingSafeEqual(actual, expectedBytes)
  } catch {
    return false
  }
}

export function getBootstrapAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const passwordHash = process.env.ADMIN_PASSWORD_HASH
  const role = process.env.ADMIN_ROLE || "SUPER_ADMIN"

  if (!email || !passwordHash || !ADMIN_ROLES.includes(role as AdminRole)) {
    throw new Error("Admin bootstrap environment is incomplete or invalid.")
  }

  return { email, passwordHash, role: role as AdminRole }
}

export async function createAdminSession(email: string, role: AdminRole) {
  const now = Math.floor(Date.now() / 1000)
  const payload: AdminSession = {
    sub: email,
    email,
    role,
    aud: SESSION_AUDIENCE,
    iat: now,
    exp: now + SESSION_TTL_SECONDS,
  }
  const encoded = Buffer.from(JSON.stringify(payload)).toString("base64url")
  const token = `${encoded}.${sign(encoded)}`
  const cookieStore = await cookies()

  cookieStore.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  })
}

export async function clearAdminSession() {
  const cookieStore = await cookies()
  cookieStore.set(COOKIE_NAME, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  })
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const token = (await cookies()).get(COOKIE_NAME)?.value
  if (!token) return null

  const [encoded, signature, extra] = token.split(".")
  if (!encoded || !signature || extra) return null

  try {
    if (!safeEqual(sign(encoded), signature)) return null
    const payload = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as AdminSession
    const now = Math.floor(Date.now() / 1000)

    if (
      payload.aud !== SESSION_AUDIENCE ||
      typeof payload.sub !== "string" ||
      typeof payload.email !== "string" ||
      !ADMIN_ROLES.includes(payload.role) ||
      !Number.isInteger(payload.exp) ||
      payload.exp <= now ||
      !Number.isInteger(payload.iat) ||
      payload.iat > now + 60
    ) return null

    return payload
  } catch {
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

