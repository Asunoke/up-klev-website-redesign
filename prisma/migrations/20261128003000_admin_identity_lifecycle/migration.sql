-- Admin identity lifecycle: invitations, revocable sessions and password resets.
ALTER TYPE "AuditAction" ADD VALUE IF NOT EXISTS 'INVITE';
ALTER TYPE "AuditAction" ADD VALUE IF NOT EXISTS 'ROLE_CHANGE';
ALTER TYPE "AuditAction" ADD VALUE IF NOT EXISTS 'PASSWORD_CHANGE';
ALTER TYPE "AuditAction" ADD VALUE IF NOT EXISTS 'ACCOUNT_LOCK';
ALTER TYPE "AuditAction" ADD VALUE IF NOT EXISTS 'ACCOUNT_UNLOCK';
ALTER TYPE "AuditAction" ADD VALUE IF NOT EXISTS 'MFA_CHANGE';
ALTER TYPE "AuditAction" ADD VALUE IF NOT EXISTS 'SESSION_REVOKE';

ALTER TABLE "admin_users"
  ADD COLUMN "passwordChangedAt" TIMESTAMP(3),
  ADD COLUMN "failedLoginCount" INTEGER NOT NULL DEFAULT 0,
  ADD COLUMN "lockedUntil" TIMESTAMP(3),
  ADD COLUMN "mfaEnabledAt" TIMESTAMP(3);

CREATE INDEX "admin_users_lockedUntil_idx" ON "admin_users"("lockedUntil");

CREATE TABLE "admin_sessions" (
  "id" TEXT NOT NULL,
  "tokenHash" CHAR(64) NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "revokedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "lastSeenAt" TIMESTAMP(3),
  "ipHash" VARCHAR(128),
  "userAgentHash" CHAR(64),
  "adminUserId" TEXT NOT NULL,
  CONSTRAINT "admin_sessions_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "admin_sessions_adminUserId_fkey"
    FOREIGN KEY ("adminUserId") REFERENCES "admin_users"("id")
    ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "admin_sessions_tokenHash_key" ON "admin_sessions"("tokenHash");
CREATE INDEX "admin_sessions_adminUserId_expiresAt_idx" ON "admin_sessions"("adminUserId", "expiresAt");
CREATE INDEX "admin_sessions_expiresAt_revokedAt_idx" ON "admin_sessions"("expiresAt", "revokedAt");

CREATE TABLE "admin_invitations" (
  "id" TEXT NOT NULL,
  "email" VARCHAR(254) NOT NULL,
  "displayName" VARCHAR(120) NOT NULL,
  "role" "AdminRole" NOT NULL,
  "tokenHash" CHAR(64) NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "acceptedAt" TIMESTAMP(3),
  "revokedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "invitedById" TEXT NOT NULL,
  CONSTRAINT "admin_invitations_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "admin_invitations_invitedById_fkey"
    FOREIGN KEY ("invitedById") REFERENCES "admin_users"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "admin_invitations_tokenHash_key" ON "admin_invitations"("tokenHash");
CREATE INDEX "admin_invitations_email_acceptedAt_revokedAt_idx"
  ON "admin_invitations"("email", "acceptedAt", "revokedAt");
CREATE INDEX "admin_invitations_expiresAt_idx" ON "admin_invitations"("expiresAt");

CREATE TABLE "admin_password_resets" (
  "id" TEXT NOT NULL,
  "tokenHash" CHAR(64) NOT NULL,
  "expiresAt" TIMESTAMP(3) NOT NULL,
  "consumedAt" TIMESTAMP(3),
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "adminUserId" TEXT NOT NULL,
  CONSTRAINT "admin_password_resets_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "admin_password_resets_adminUserId_fkey"
    FOREIGN KEY ("adminUserId") REFERENCES "admin_users"("id")
    ON DELETE CASCADE ON UPDATE CASCADE
);
CREATE UNIQUE INDEX "admin_password_resets_tokenHash_key" ON "admin_password_resets"("tokenHash");
CREATE INDEX "admin_password_resets_adminUserId_expiresAt_idx"
  ON "admin_password_resets"("adminUserId", "expiresAt");
