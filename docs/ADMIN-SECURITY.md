# UP KLEV admin and applicant data security checklist

This is the security acceptance checklist for the admissions and administration implementation. It is not a claim that the controls are already live.

## Identity and sessions
- No public admin registration route.
- Provision the first super-admin through a one-time, server-side bootstrap process; remove the bootstrap secret immediately after use.
- Use secure, HttpOnly, SameSite cookies, short session lifetimes, rotation after authentication and revocation on logout.
- Require MFA for super-admin accounts before production launch.
- Enforce role checks on every server mutation and sensitive read.
- Do not expose internal notes, audit metadata or applicant documents in public API responses.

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
- Add monitoring for repeated login failures, unauthorized access and upload abuse.
- Keep a tamper-resistant audit trail for administrative actions.
