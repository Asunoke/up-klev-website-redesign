# UP KLEV admin and applicant data security

## Current authentication foundation

The current implementation provides a **single bootstrap administrator** configured through deployment secrets. It is an initial secure-access layer, not yet the final multi-user administration system.

- No public registration or password-reset endpoint exists.
- Passwords are verified against a salted scrypt hash; plaintext passwords are never stored.
- The session is an HMAC-SHA256 signed token in an HttpOnly, SameSite=Strict cookie. Production uses the `__Host-` cookie prefix and Secure.
- Sessions expire after eight hours. Logout clears the cookie.
- Login rejects cross-origin requests and malformed/oversized payloads.
- Protected admin pages verify the session on the server before rendering.
- Roles are restricted to `SUPER_ADMIN`, `ADMISSIONS`, `ACADEMICS`, and `EDITOR`; server-side role guards are available for the next protected modules.

### Configure the first administrator

1. Generate a password hash locally. Do not paste the real password into source control or a ticket:

   ```bash
   read -s -p 'New admin password: ' ADMIN_PASSWORD; printf '\\n'; printf '%s' "$ADMIN_PASSWORD" | pnpm admin:hash; unset ADMIN_PASSWORD
   ```

2. Add these values to the hosting provider's encrypted environment variables (and to a local `.env.local` for development):
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD_HASH` (the generated `scrypt$...` output)
   - `ADMIN_ROLE=SUPER_ADMIN`
   - `AUTH_SECRET` (a cryptographically random secret of at least 32 characters)

3. Deploy, then open `/admin/login`.

Do not commit real credentials. Rotate the password hash and `AUTH_SECRET` after suspected compromise. Rotating `AUTH_SECRET` invalidates all existing sessions.

## Planned database-backed identity lifecycle

The follow-up schema migration introduces one-time invitation records, revocable session digests, one-time password-reset digests, failed-login counters, temporary lock timestamps and MFA activation metadata. These are persistence primitives only: the current bootstrap login does not yet consume them. Database-backed sign-in, invitation delivery, reset flows, MFA and lockout enforcement must be implemented and tested before these controls can be considered active.

## Production limitations before launch

This bootstrap mode intentionally supports one shared administrator identity only. Before institutional production use, complete all of the following:

- Replace bootstrap credentials with database-backed `AdminUser` identities and individual accounts.
- Add MFA (mandatory for super-admins), invitation and password-reset flows.
- Add a **distributed** login rate limit at the edge/WAF. In-memory limits are not sufficient on serverless deployments.
- Add session revocation/rotation and an audit event for login, logout and sensitive operations.
- Apply `requireAdminRole` to each server action, route handler and sensitive read; hiding UI controls is not authorization.
- Add security monitoring and test recovery procedures.

## Applicant information

- Collect only information required by UP KLEV for the admissions process.
- Obtain explicit privacy consent and retain its timestamp.
- Avoid logging names, phone numbers, email addresses, document contents, access tokens or raw IP addresses.
- Restrict exports to authorized roles and audit every export.
- Define retention and deletion periods with the institution before production use.

## File handling

- Private bucket only; no public read access.
- Random object keys generated server-side.
- MIME allowlist plus signature inspection.
- Size limits, rate limits and malware scanning.
- Quarantine before staff download.
- Signed download links with a short expiry, issued only after authorization.

## Operational controls

- Keep database and storage credentials in encrypted deployment secrets.
- Use least-privilege database credentials for runtime and migration roles.
- Enable database backups and periodically test restore.
- Keep a tamper-resistant audit trail for administrative actions.
