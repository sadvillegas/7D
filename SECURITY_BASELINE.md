# Security Baseline (Non-Negotiables)

This project must follow an "assume hostile internet" posture.

## Principles
- Minimise exposed attack surface (admin gated, least privileges).
- Validate and sanitise all external input.
- Protect sessions and authentication flows.
- Keep secrets out of git.
- Log and rate-limit public endpoints.

These align with OWASP ASVS / OWASP Cheat Sheets guidance. 
Refs:
- OWASP ASVS: https://owasp.org/www-project-application-security-verification-standard/  [oai_citation:5‡OWASP](https://owasp.org/www-project-application-security-verification-standard/?utm_source=chatgpt.com)
- OWASP Input Validation: https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html  [oai_citation:6‡OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html?utm_source=chatgpt.com)
- OWASP Session Management: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html  [oai_citation:7‡OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html?utm_source=chatgpt.com)
- OWASP Authentication: https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html  [oai_citation:8‡OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html?utm_source=chatgpt.com)

## Admin access policy
- Local dev: open on localhost only.
- Staging: will be IP-restricted at platform layer.
- Production: will be IP-restricted at platform layer (Oscar home IP) + break-glass procedure.

## Secrets & env vars
- `.env.local` must be gitignored.
- Never commit `PAYLOAD_SECRET`, `DATABASE_URL`, API keys.
- Use separate secrets for staging vs production.

## Public endpoints (forms)
- Enquiry + referral endpoints must implement:
  - server-side validation
  - basic rate limiting
  - spam controls (honeypot at minimum)
  - minimal PII retention

## Logging
- Log: form submissions (metadata), admin logins, admin content publishes/updates.
- Do not log sensitive fields (medical details, etc).