# 7D Landing + CMS

SEO-first landing site backed by Payload CMS (embedded in Next.js) with Postgres.

## Stack
- Next.js (App Router, TypeScript, Tailwind)
- Payload CMS (native Next.js integration)
- Postgres (local via Docker Compose)

## Local setup
1) Install deps
```
npm install
```

2) Start Postgres
```
docker compose up -d
```

3) Env vars
Create `.env.local` at repo root (never commit this file):
```
DATABASE_URL=postgresql://payload:payload@localhost:5432/payload_7d
PAYLOAD_SECRET=CHANGE_ME_GENERATE_A_RANDOM_SECRET
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

4) Run dev
```
npm run dev
```

Open:
- Site: http://localhost:3000
- Admin: http://localhost:3000/admin

## Seed content (optional)
```
npm run seed
```

## Build
```
npm run build
```

## Scripts
- `npm run dev` — local dev
- `npm run build` — production build
- `npm run seed` — seed placeholder content
- `npm run generate:types` — generate Payload types
- `npm run generate:importmap` — regenerate admin import map

## Notes
- Staging-first workflow. Production deployment comes after staging validation.
- Admin IP restrictions are enforced at the hosting layer for staging/production.
- Public enquiry/referral submissions are handled via `/api/enquiry` and `/api/referral`.
