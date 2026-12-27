# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in the Skill Dem Edu codebase, please do **not** open a public issue with exploit details. Contact the repository maintainers privately with a description and reproduction steps so the issue can be remediated promptly.

## Implemented Security Controls

- **HTTP Security Headers:** Configured via `helmet` (CSP, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors 'none'`, and HSTS in production).
- **CORS Allowlist:** Only configured `FRONTEND_ORIGIN` origins are permitted.
- **Rate Limiting:** Separate rate limits for public API routes, enquiry submissions, and admin sign-in attempts.
- **Input Validation & Sanitization:** Strict Zod schemas on both client and server, control-character stripping, and Indian mobile normalization.
- **Spam & Duplicate Protection:** Honeypot field filtering and 5-minute duplicate enquiry detection.
- **SQL Injection Protection:** Parameterized queries (`$1, $2, ...`) across all PostgreSQL operations.
- **CSV Formula Injection Protection:** Exported CSV fields starting with `=`, `+`, `-`, `@`, `\t`, or `\r` are safely neutralized.
- **Authentication:** `crypto.scryptSync` password hashing with random per-user salt and `timingSafeEqual` verification. Admin sessions use signed JWTs delivered in `HttpOnly`, `SameSite` cookies (and `Authorization: Bearer` header support).
- **Secrets Management:** Database credentials, SMTP credentials, JWT secrets, and admin passwords are strictly loaded from environment variables and never committed to source control.
- **No Default Admin Password:** Initial admin accounts are provisioned exclusively via `npm run seed:admin --workspace=backend` with explicit environment variables.
