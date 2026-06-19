# Brew & Bloom

A production-ready café digital experience built from the Brew & Bloom design system. Seoul-inspired warmth meets Scandinavian minimalism.

## Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS |
| Backend | NestJS, Prisma, PostgreSQL, Redis |
| Payments | Stripe |
| Email | Resend |
| Social | Instagram Graph API |

## Project structure

```
apps/
  web/     # Next.js frontend
  api/     # NestJS backend
stitch_brew_bloom_digital_experience/
  brew_bloom/DESIGN.md   # Original design tokens (source of truth)
```

## Prerequisites

- Node.js 20+
- PostgreSQL 15+
- Redis 7+ (optional for local dev)

## Quick start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

```bash
cp .env.example apps/web/.env.local
cp .env.example apps/api/.env
```

Edit the files with your database URL, JWT secrets, and API keys.

### 3. Set up the database

```bash
cd apps/api
npx prisma migrate dev
npx prisma db seed
```

### 4. Run locally

```bash
# Terminal 1 — frontend (http://localhost:3000)
npm run dev

# Terminal 2 — backend (http://localhost:4000)
npm run dev:api
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Next.js dev server |
| `npm run dev:api` | Start NestJS API |
| `npm run build` | Build web + API |
| `npm run lint` | Lint all workspaces |
| `npm run test` | Run unit tests |
| `npm run test:e2e` | Run Playwright + axe accessibility tests |

## API documentation

When the API is running, OpenAPI docs are available at:

```
http://localhost:4000/api/docs
```

## Design system

All colors, typography, spacing, and component rules are derived from `stitch_brew_bloom_digital_experience/brew_bloom/DESIGN.md` and encoded in `apps/web/src/styles/tokens.css`.

## Deployment

- **Frontend:** Vercel (`apps/web`)
- **Backend:** Railway / Fly.io (`apps/api`)
- **Database:** Managed PostgreSQL (Neon, Supabase, or RDS)
