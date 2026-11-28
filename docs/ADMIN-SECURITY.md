# UP KLEV admin and applicant data security

## Database-backed administrator authentication

The admin login now authenticates individual `AdminUser` records in PostgreSQL.

- Passwords use salted scrypt hashes; plaintext passwords are never stored.
- Session cookies contain a cryptographically random opaque token. PostgreSQL stores only its SHA-256 digest.
- Sessions expire after eight hours and are checked against the database on every protected request.
- Logout revokes the current session in the database and clears the HttpOnly cookie.
- Disabling an administrator or revoking a session takes effect on the next request.
- Failed passwords increment a database counter. Five failed attempts trigger a 15-minute account lock and revoke that account's active sessions.
- Successful sign-in resets the failed-login counter and records an audit event.
- Request IP and user-agent values are never stored raw; only keyed digests are persisted.
- Login/logout reject cross-origin requests and malformed or oversized payloads.
- Unknown email addresses follow a dummy scrypt verification path to reduce account enumeration.
- The server-side role guard reads the current role from PostgreSQL, not from a client-controlled cookie.

### Create the first administrator (one time)

1. Generate a strong password hash locally:

   ```bash
   read -s -p 'New admin password: ' ADMIN_PASSWORD
   printf '\\n'
   printf '%s' "$ADMIN_PASSWORD" | pnpm admin:hash
   unset ADMIN_PASSWORD
   ```

2. In a trusted environment with the target PostgreSQL connection configured, set these temporary variables:
   - `SEED_ADMIN_EMAIL`
   - `SEED_ADMIN_DISPLAY_NAME`
   - `SEED_ADMIN_PASSWORD_HASH` (the `scrypt$...` output)
   - `SEED_ADMIN_ROLE=SUPER_ADMIN`

3. Run `pnpm admin:seed` exactly once. The seed refuses to overwrite an existing account.
4. Remove all `SEED_ADMIN_*` variables from the environment immediately.
5. Configure `AUTH_SECRET` as a random secret of at least 32 characters. It is used to create keyed digests of request metadata.

There is no public registration route. Do not expose the seed command through an HTTP endpoint.

## Remaining launch gates

The database-backed sign-in and revocable sessions are implemented in this phase. The following are **not yet implemented** and must remain launch gates:

- MFA/TOTP and recovery codes (the schema field is only a persistence primitive).
- Invitation delivery and acceptance.
- Password-reset flow and token consumption.
- Distributed login throttling at the edge/WAF. Database lockout is a secondary control, not a substitute for distributed rate limiting.
- Role-specific authorization on every admissions, academic, editorial and financial route/action as those modules are added.
- Security monitoring and tested recovery procedures.

Do not mark MFA, invitations or password resets as active until their complete flows are implemented and tested.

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
