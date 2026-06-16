# Stack Decisions

## Chosen stack
- Next.js (App Router, TypeScript): SEO-critical site, pre-rendered pages.
- Payload CMS (embedded in Next.js): schema-driven content, strong editorial UI, structure locked by dev.
- Postgres (managed later; local via Docker Compose for now).

## Why this stack
- Next.js provides first-class patterns for modern full-stack web apps and production builds. See create-next-app docs. 
- Payload provides native Next.js support and a schema-driven Admin UI.
- Vercel provides branch-based preview deployments (we will treat `staging` branch as the staging environment).

References:
- Next.js create-next-app docs: https://nextjs.org/docs/app/api-reference/cli/create-next-app   [oai_citation:2‡Next.js](https://nextjs.org/docs/app/api-reference/cli/create-next-app?utm_source=chatgpt.com)
- Payload install docs: https://payloadcms.com/docs/getting-started/installation  [oai_citation:3‡Payload](https://payloadcms.com/docs/getting-started/installation?utm_source=chatgpt.com)
- Vercel environments docs: https://vercel.com/docs/deployments/environments  [oai_citation:4‡Vercel](https://vercel.com/docs/deployments/environments?utm_source=chatgpt.com)

## Build acceptance criteria
- `npm run dev` works locally
- `npm run build` succeeds locally (before any Vercel deploy)
- `/admin` loads locally and first admin user can be created