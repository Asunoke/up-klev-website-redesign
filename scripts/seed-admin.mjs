import { AdminRole, PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

const allowedRoles = new Set<string>(Object.values(AdminRole))

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase()
  const displayName = process.env.SEED_ADMIN_DISPLAY_NAME?.trim()
  const passwordHash = process.env.SEED_ADMIN_PASSWORD_HASH
  const role = process.env.SEED_ADMIN_ROLE || "SUPER_ADMIN"

  if (!email || !displayName || !passwordHash || !allowedRoles.has(role)) {
    throw new Error(
      "Set SEED_ADMIN_EMAIL, SEED_ADMIN_DISPLAY_NAME, SEED_ADMIN_PASSWORD_HASH and a valid SEED_ADMIN_ROLE.",
    )
  }

  const [algorithm, salt, hash, extra] = passwordHash.split("$")
  if (
    algorithm !== "scrypt" ||
    !salt ||
    !hash ||
    extra ||
    Buffer.from(salt, "base64url").length !== 16 ||
    Buffer.from(hash, "base64url").length !== 64
  ) {
    throw new Error("SEED_ADMIN_PASSWORD_HASH is not a valid scrypt hash.")
  }

  const existing = await prisma.adminUser.findUnique({ where: { email } })
  if (existing) {
    throw new Error("An administrator with this email already exists; seed will not overwrite it.")
  }

  await prisma.$transaction(async (tx) => {
    const admin = await tx.adminUser.create({
      data: {
        email,
        displayName,
        passwordHash,
        role: role as AdminRole,
        passwordChangedAt: new Date(),
        isActive: true,
      },
    })

    await tx.auditLog.create({
      data: {
        action: "CREATE",
        entityType: "AdminUser",
        entityId: admin.id,
        actorId: admin.id,
        metadata: { source: "one_time_seed", role },
      },
    })
  })

  console.log("Initial UP KLEV administrator created. Remove the SEED_ADMIN_* environment variables now.")
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : "Administrator seed failed.")
    process.exitCode = 1
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
