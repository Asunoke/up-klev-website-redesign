# UP KLEV — University platform foundation

This repository is being extended from a public information website into a university operations platform. The current phase establishes the relational data model. It does **not** yet activate application submission, administrator sign-in, or document uploads.

## Architecture decisions

- **Web:** Next.js App Router (existing application).
- **Database:** Neon PostgreSQL.
- **ORM and migrations:** Prisma.
- **Private documents:** private object storage, accessed only through short-lived signed URLs issued after server-side authorization. Never store applicant documents in `public/`, a public bucket, or a browser-readable URL.
- **Admin access:** server-validated sessions and role-based authorization. Roles are `SUPER_ADMIN`, `ADMISSIONS`, `ACADEMICS`, and `EDITOR`.
- **Auditability:** sensitive administrative actions, status changes, document access, and exports are designed to be auditable.

## Data model

| Area | Models | Purpose |
| --- | --- | --- |
| Staff access | `AdminUser`, `AdminInvitation`, `AdminSession`, `AdminPasswordReset` | Individual identities, invitation lifecycle, revocable sessions and one-time password-reset tokens |
| Academic catalogue | `AcademicProgram` | Programs editable without code changes |
| Admissions | `AdmissionCycle`, `Application` | Intake periods and candidate dossiers |
| Private files | `ApplicationDocument` | Private object keys and scan state; file bytes remain outside PostgreSQL |
| Workflow | `ApplicationStatusHistory` | Immutable status transition history |
| Editorial CMS | `NewsPost`, `UniversityEvent` | Draft, scheduled, published and archived content |
| Security | `AuditLog` | Administrative audit trail |

## Environment

Create local and deployment variables from the names below. Never commit real values.

```dotenv
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DB?sslmode=require"
DIRECT_URL="postgresql://USER:PASSWORD@HOST/DB?sslmode=require"
```

Use Neon pooled connection strings for runtime traffic and a direct connection string for schema migrations where required by the selected Neon/Prisma setup. Keep both values in the hosting provider's encrypted environment-variable store.

## Initial setup

After dependencies are installed:

```bash
pnpm add @prisma/client
pnpm add -D prisma
pnpm prisma generate
pnpm prisma migrate dev --name university_platform_init
```

For production, review the generated migration, then run:

```bash
pnpm prisma migrate deploy
```

Do not run a production migration until the Neon database has been created and its backup/restore expectations are understood.

## Document security requirements

The upload implementation must satisfy all of the following before accepting real applicant files:

1. Authenticate the applicant or use a high-entropy, expiring application-upload token.
2. Authorize every upload, download, preview, and deletion on the server.
3. Keep the bucket private; persist only an opaque object key in `ApplicationDocument.storageKey`.
4. Enforce a small allowlist of document MIME types and extensions, a strict per-file size limit, and a per-application total limit.
5. Verify file signatures (not only the browser-provided MIME type); reject executable and archive formats unless explicitly required.
6. Generate storage keys server-side; never trust user-supplied paths or filenames.
7. Scan uploaded files before making them available to staff; keep pending or suspicious files quarantined.
8. Issue short-lived signed download URLs only after a role check and write an audit event for sensitive access.
9. Apply rate limits and CSRF/origin protections to upload and application endpoints.
10. Define retention, deletion, and applicant privacy procedures with the university before collecting real documents.

## Authorization matrix

| Capability | SUPER_ADMIN | ADMISSIONS | ACADEMICS | EDITOR |
| --- | --- | --- | --- | --- |
| Manage admin users and roles | Yes | No | No | No |
| View and process applications | Yes | Yes | No | No |
| View/download application documents | Yes | Yes | No | No |
| Manage programs | Yes | No | Yes | No |
| Manage admission cycles | Yes | Yes | No | No |
| Manage news and events | Yes | No | No | Yes |
| Read audit logs | Yes | No | No | No |

All permissions must be enforced in server-side actions/route handlers, not only by hiding dashboard navigation.

## Delivery sequence

1. **Data foundation (this phase):** schema, indexes, role vocabulary, audit and status history.
2. **Identity and access:** database-backed admin identities, one-time invitations, revocable sessions, password reset, MFA, lockout controls and server-side role checks.
3. **Admissions:** validated application submission, reference generation, applicant confirmation, private document upload and review.
4. **Administration:** searchable application queue, status workflow, document review, audit trail and exports.
5. **CMS:** CRUD for programs, admission cycles, news and events; public pages read published records only.
6. **Production hardening:** malware scanning, rate limits, backups, retention policy, accessibility and end-to-end tests.

## Current limitation

No credentials, storage bucket, admin identity, or database instance are committed to this repository. This phase intentionally does not pretend those services are provisioned. Real submission and document handling must remain disabled until the next phases are implemented and configured.


## Admin identity lifecycle schema (next migration)

The follow-up migration adds the persistence primitives required to move beyond the single environment-based bootstrap account:

- `AdminSession` stores only a SHA-256 token digest, expiry and revocation timestamps. Raw session tokens must never be stored.
- `AdminInvitation` stores a digest of a single-use invitation token, intended email/role and expiry. The raw token is shown only once to the delivery layer.
- `AdminPasswordReset` stores a digest of a short-lived, single-use reset token.
- `AdminUser` gains failed-login counters, a temporary lock timestamp, password-change timestamp and MFA activation timestamp.
- Audit actions now cover invitation, role change, password change, lock/unlock, MFA changes and session revocation.

This migration is schema-only. It does not activate database-backed login, email delivery, password reset, MFA or lockout behavior. Those require the Prisma runtime dependency, configured database, transactional server routes and end-to-end tests. Do not run this migration against production until it has been reviewed and a backup is available.
