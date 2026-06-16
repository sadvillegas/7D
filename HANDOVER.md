# 7D Project — Handover Document

> Last updated: 2 March 2026
> Branch: `staging`
> Status: Local development complete. Not yet deployed.

---

## 1. What This Project Is

A single-page marketing site for **7D**, an NDIS-aligned creative support collective based in Sydney. The primary audience is **families and carers** searching for support options. The site's two conversion goals are **enquiry submissions** and **professional/family referrals**.

Content is managed through Payload CMS (admin UI at `/admin`). Editors can update text, reorder items, and swap media — but the page structure (sections, layout) is locked by the schema. There is no page-builder; this is an editorial-only CMS.

### Design intent

- Tone: "assertive clarity" — high-trust, not clinical
- Visual references: overflow.sui.io, lusion.co
- Typography: Fraunces (display) + Space Grotesk (body)
- Colour tokens: paper, ink, graphite, ember, moss, cloud (CSS custom properties)

---

## 2. Tech Stack

| Layer | Choice | Version |
|-------|--------|---------|
| Framework | Next.js (App Router, TypeScript) | 16.1.6 |
| CMS | Payload CMS (embedded in Next.js) | 3.74.0 |
| Database | PostgreSQL (Docker Compose locally) | 16-alpine |
| Rich text | Lexical via `@payloadcms/richtext-lexical` | 3.74.0 |
| Styling | Tailwind CSS v4 + PostCSS | ^4 |
| Image processing | Sharp | ^0.33.0 |
| Hosting (planned) | Vercel | — |

The build uses webpack mode (`next dev --webpack` / `next build --webpack`) because Payload 3.x requires it over Turbopack.

---

## 3. Project Structure

```
├── CMS_CONTRACT.md          # Schema contract — source of truth for CMS fields
├── PROJECT_BRIEF.md         # Product goals, audience, tone, design refs
├── README.md                # Local setup instructions
├── SECURITY_BASELINE.md     # Security requirements (OWASP ASVS-informed)
├── STACK_DECISIONS.md        # Why this stack was chosen
├── WORKFLOW_RULES.md         # Git workflow and reporting rules
├── HANDOVER.md               # ← This document
├── docker-compose.yml        # Postgres 16 on port 5433
├── package.json
├── tsconfig.json             # Strict TS, path aliases @/* and @payload-config
├── next.config.mjs           # withPayload wrapper, webpack extension aliases
├── postcss.config.mjs        # Tailwind PostCSS plugin
├── eslint.config.mjs         # Next.js vitals + TS rules
├── .env.local                # Secrets (gitignored)
├── .gitignore
├── public/
│   ├── favicon.ico
│   └── media/                # Payload uploads (gitignored)
└── src/
    ├── payload.config.ts     # Central CMS config (collections, globals, DB)
    ├── seed.ts               # Placeholder content seeder
    ├── payload-types.ts      # Auto-generated types (run generate:types)
    ├── access/
    │   ├── isAdmin.ts
    │   └── isAdminOrPublicRead.ts
    ├── lib/
    │   ├── rateLimit.ts      # In-memory fixed-window rate limiter
    │   ├── request.ts        # IP extraction + anonymisation
    │   └── validation.ts     # Form field validators
    ├── util/
    │   └── logging.ts        # Audit logging hooks (admin actions)
    ├── components/
    │   ├── EnquiryForm.tsx    # Client-side enquiry form
    │   └── ReferralForm.tsx   # Client-side referral form
    ├── collections/
    │   ├── Capability.ts
    │   ├── Enquiry.ts        # Admin-only
    │   ├── Journey.ts
    │   ├── Media.ts
    │   ├── OutcomeMetric.ts
    │   ├── Person.ts
    │   ├── Policy.ts
    │   ├── Referral.ts       # Admin-only, consent validation
    │   ├── Testimonial.ts
    │   └── Users.ts          # Auth collection
    ├── globals/
    │   ├── LandingPage.ts    # All homepage sections
    │   ├── Navigation.ts     # Header + footer links
    │   └── SiteSettings.ts   # Branding, contact, SEO defaults
    └── app/
        ├── layout.tsx        # Root HTML, fonts, metadata
        ├── globals.css       # Tailwind, colour tokens, animations
        ├── (frontend)/
        │   ├── layout.tsx
        │   ├── page.tsx      # Homepage (ISR, parallel data loading)
        │   ├── enquiry/page.tsx
        │   └── referral/page.tsx
        ├── api/
        │   ├── enquiry/route.ts   # POST — public form submission
        │   └── referral/route.ts  # POST — public form submission
        └── (payload)/
            ├── layout.tsx         # Payload admin shell
            ├── custom.scss        # Admin style overrides (empty)
            ├── admin/[[...segments]]/
            │   ├── page.tsx       # Admin catch-all
            │   ├── not-found.tsx
            │   └── importMap.js   # Auto-generated
            └── api/
                ├── [...slug]/route.ts           # REST API
                ├── graphql/route.ts             # GraphQL
                └── graphql-playground/route.ts  # Dev-only playground
```

---

## 4. CMS Schema Summary

Full field-level detail lives in `CMS_CONTRACT.md`. This is a structural overview.

### Globals

| Global | Purpose | Key fields |
|--------|---------|------------|
| **SiteSettings** | Branding + SEO | siteName, contact email/phone, address, socialLinks[], seoDefaults |
| **Navigation** | Header + footer links | headerLinks[], footerLinks[] |
| **LandingPage** | Homepage content (locked structure) | hero, valueProps[], capabilitiesIntro, featuredCapabilities, howItWorks[], proof (people/journeys/testimonials/metrics), safeguardsTeaser, ctaBlock |

### Collections

| Collection | Public read | Public create | Notes |
|------------|-----------|--------------|-------|
| **Users** | No | No | Auth collection for admin login |
| **Media** | Yes | No | Images + PDFs, stored in `public/media/` |
| **Capability** | Yes | No | Services with NDIS mapping notes (internal) |
| **Person** | Yes | No | Team profiles |
| **Journey** | Yes | No | Case studies, anonymisation flag |
| **Testimonial** | Yes | No | Quotes with author type (carer/participant/professional) |
| **OutcomeMetric** | Yes | No | Impact measurement, non-clinical language |
| **Policy** | Yes | No | Compliance docs with version + effective date |
| **Enquiry** | **No** | **No** | Admin-only. Public submission via `/api/enquiry` route |
| **Referral** | **No** | **No** | Admin-only. Public submission via `/api/referral` route |

### Access control pattern

- `isAdminOrPublicRead`: Used by content collections — anonymous users can read, only authenticated admins can write.
- `isAdmin`: Used by Enquiry and Referral — no public access at all via Payload's REST/GraphQL API. Public submissions go through dedicated Next.js API routes that use `overrideAccess: true` server-side after validation.

---

## 5. Security Controls Implemented

Per `SECURITY_BASELINE.md`:

| Control | Implementation | Location |
|---------|---------------|----------|
| **Rate limiting** | Fixed-window in-memory limiter. Enquiry: 5/60s. Referral: 3/60s. Per IP. | `src/lib/rateLimit.ts`, used in API routes |
| **Honeypot** | Hidden `company` field in both forms. If filled, submission silently returns `{ ok: true }` without persisting. | API routes + form components |
| **Input validation** | Server-side allow-list validation: max lengths, email format, consent boolean, enum-checked referrerType. | `src/lib/validation.ts`, used in API routes |
| **IP anonymisation** | Last octet zeroed (IPv4) / last 5 groups dropped (IPv6) before logging. | `src/lib/request.ts` |
| **Audit logging** | Admin logins, collection changes, and global edits logged via Payload hooks. Metadata only — no PII or message bodies. | `src/util/logging.ts` |
| **Secrets management** | `.env.local` gitignored. Separate secrets per environment. | `.gitignore`, `SECURITY_BASELINE.md` |
| **Admin access restriction** | Documented but **not yet enforced in code** — IP restriction is intended at the hosting layer (Vercel/Cloudflare). | `SECURITY_BASELINE.md` |

### What is NOT yet implemented

- IP-based admin restriction at the platform layer (Vercel/Cloudflare rules)
- Email notifications on new enquiry/referral
- CSRF token validation on form submissions (Next.js provides some protection by default via same-origin checks on server actions, but the API routes are plain POST handlers)
- Persistent rate limiting (current implementation resets on process restart and doesn't sync across instances)

---

## 6. Frontend Architecture

### Homepage (`src/app/(frontend)/page.tsx`)

- Server component that loads all three globals in parallel via `Promise.all()`
- Uses Next.js ISR with `revalidate: 60` (rebuilds static page every 60 seconds)
- Has **fallback content** if the database is unavailable — the site won't crash, it will show placeholder text
- Renders sections in order: Header → Hero → Value Props → Capabilities → How It Works → Testimonials → Outcomes → Safeguards → CTA → Footer

### Forms

Two client components (`"use client"`) that POST to the API routes:

- **EnquiryForm**: name, email, phone (optional), message
- **ReferralForm**: referrerType (select), referrerName, referrerEmail, participantName (optional), message, consentConfirmed (checkbox)

Both include:
- Honeypot field (hidden `company` input)
- Status handling: idle → loading → success/error/rate-limit
- Colour-coded feedback messages

### Styling

- Tailwind CSS v4 with `@tailwindcss/postcss` plugin
- Custom CSS properties in `globals.css` for colour tokens
- Two custom animations:
  - `fade-up`: staggered entrance with 0.1s/0.2s/0.3s delay classes
  - `floaty`: continuous 8s vertical bob for decorative elements
- `prefers-reduced-motion: reduce` disables all animations

---

## 7. How to Run Locally

### Prerequisites
- Node.js (v20+)
- Docker (for Postgres)

### Steps

```bash
# 1. Start Postgres
docker compose up -d

# 2. Install dependencies
npm install

# 3. Create .env.local (if not present)
#    DATABASE_URL=postgresql://payload:payload@localhost:5433/payload_7d
#    PAYLOAD_SECRET=<generate a random 64-char hex string>
#    NEXT_PUBLIC_SITE_URL=http://localhost:3000

# 4. Start dev server (auto-migrates database on first run)
npm run dev

# 5. Open http://localhost:3000/admin — create first admin user

# 6. Seed placeholder content (optional, creates admin@7d.local / changeme123)
npm run seed

# 7. Open http://localhost:3000 — see the landing page
```

### Key commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Dev server (webpack mode) |
| `npm run build` | Production build |
| `npm run seed` | Populate placeholder content |
| `npm run generate:types` | Regenerate `payload-types.ts` from schema |
| `npm run generate:importmap` | Regenerate Payload import map |
| `npm run payload` | Run Payload CLI commands |

---

## 8. What Has Been Done

1. **Project scaffold**: Next.js 16 + Payload CMS 3.74 + Postgres, integrated and building cleanly.
2. **Full CMS schema**: All 10 collections and 3 globals per `CMS_CONTRACT.md`, with field-level validation and access control.
3. **Access control**: Enquiry/Referral locked to admin; content collections publicly readable; public form submission via dedicated API routes.
4. **Public form routes**: `/api/enquiry` and `/api/referral` with rate limiting, honeypot, server-side validation, and audit logging.
5. **Form UI components**: Client-side EnquiryForm and ReferralForm with status feedback.
6. **Landing page**: Server-rendered homepage loading all CMS content with ISR (60s) and DB-unavailable fallbacks.
7. **Seed script**: Populates all collections and globals with placeholder content.
8. **Audit logging**: Hooks on admin login, collection changes, and global edits.
9. **Design tokens**: CSS colour system, typography (Fraunces + Space Grotesk), animations.

### Build status

`npm run build` passes locally. The `/admin` UI loads. Postgres connection is verified.

---

## 9. What Remains To Be Done

### Must-have (before production)

- [ ] **Commit and PR** all current work into `staging` branch
- [ ] **Admin IP restriction** at the hosting layer (Vercel middleware or Cloudflare rules per `SECURITY_BASELINE.md`)
- [ ] **Persistent rate limiting** — current in-memory implementation resets on deploy. Consider Vercel KV, Upstash Redis, or a Postgres-backed solution if multi-instance.
- [ ] **Email notifications** on new enquiry/referral submissions (not specified in contract but operationally essential)
- [ ] **PAYLOAD_SECRET rotation** — the current `.env.local` value is for local dev only. Generate new secrets for staging and production.
- [ ] **Pin dependency versions** — `@payloadcms/*` packages are currently set to `"latest"`. Pin to `3.74.0` (or whatever version is tested) before deploying.
- [ ] **Visual design and content** — current homepage uses placeholder text and minimal styling. Real copy, imagery, and polished CSS are needed.

### Should-have

- [ ] **SEO**: Structured data (JSON-LD), sitemap.xml, robots.txt, Open Graph images
- [ ] **Policy pages**: Individual policy page routes (e.g., `/policies/privacy`) — currently only the collection exists, no frontend routes
- [ ] **Error pages**: Custom 404 and 500 pages for the frontend
- [ ] **Analytics**: Privacy-respecting analytics integration (e.g., Plausible, Fathom)
- [ ] **Accessibility audit**: WCAG 2.1 AA compliance review of the final styled site

### Nice-to-have

- [ ] **GraphQL playground** is exposed in dev — confirm it's disabled in production builds
- [ ] **Media optimisation**: Ensure Payload + Sharp image transforms are configured for responsive images
- [ ] **Staging preview environment**: Vercel branch previews for the `staging` branch

---

## 10. Key Decisions and Rationale

| Decision | Rationale | Reference |
|----------|-----------|-----------|
| Payload embedded in Next.js (not standalone) | Single deployment unit, shared auth, simpler infra | `STACK_DECISIONS.md` |
| No page-builder | Editors change text, not layout. Prevents structural drift. | `CMS_CONTRACT.md`, `PROJECT_BRIEF.md` |
| Enquiry/Referral admin-only in CMS API | Public create via Payload API would bypass rate limiting and validation. Dedicated routes give full control. | `SECURITY_BASELINE.md` |
| In-memory rate limiter (not Redis) | Good enough for single-instance dev/staging. Flagged as a known limitation for production. | `src/lib/rateLimit.ts` |
| Webpack mode (not Turbopack) | Payload 3.x requires webpack for its admin UI bundling. | `next.config.mjs` |
| Lexical for rich text | Payload's default. Used only for Policy body content. Most fields are plain text. | `src/payload.config.ts` |
| ISR with 60s revalidate | Balance between freshness and performance. Content changes are infrequent. | `src/app/(frontend)/page.tsx` |
| IP anonymisation in logs | Comply with privacy requirements in `SECURITY_BASELINE.md`. Never log full IPs. | `src/lib/request.ts` |

---

## 11. Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | Postgres connection string |
| `PAYLOAD_SECRET` | Yes | Signs admin sessions. Must be unique per environment. |
| `NEXT_PUBLIC_SITE_URL` | Yes | Base URL for the site (used in metadata, OG tags) |

The `.env.local` file is gitignored. Each environment (local, staging, production) needs its own copy with unique secrets.

---

## 12. Existing Documentation

Read these in order for full context:

1. **`PROJECT_BRIEF.md`** — What the project is, who it's for, what it needs to achieve
2. **`STACK_DECISIONS.md`** — Why this tech stack was chosen
3. **`CMS_CONTRACT.md`** — Exact CMS field specifications (source of truth for schema)
4. **`SECURITY_BASELINE.md`** — Security requirements and constraints
5. **`WORKFLOW_RULES.md`** — Git workflow, reporting format, build gate criteria
6. **`README.md`** — Local setup instructions

---

## 13. Known Issues and Caveats

1. **Lockfile warning**: Next.js detects a parent-directory `package-lock.json`. Mitigated by `outputFileTracingRoot: process.cwd()` in `next.config.mjs`.
2. **SCSS deprecation warnings**: Payload's admin UI SCSS triggers "future import deprecation" warnings during build. These are cosmetic and come from Payload's own stylesheets — not our code.
3. **`"latest"` dependencies**: The `@payloadcms/*` packages are unpinned. A breaking Payload release could break the build. Pin before deploying.
4. **Rate limiter is ephemeral**: Resets on process restart, doesn't sync across Vercel serverless instances. Acceptable for low-traffic launch but needs replacement at scale.
5. **No automated tests**: There are no unit or integration tests. Consider adding at least API route tests (enquiry/referral validation) and a build smoke test.
6. **Seed script is additive**: Running `npm run seed` multiple times creates duplicate records (except for the admin user check). Clear the database first if re-seeding.
