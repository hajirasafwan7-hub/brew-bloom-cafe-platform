# Brew & Bloom Backend Architecture

## Overview

NestJS REST API serving the Brew & Bloom café platform with PostgreSQL persistence, Redis-ready job queues, and third-party integrations.

## Stack

| Component | Technology |
|-----------|------------|
| API Framework | NestJS 10 |
| Database | PostgreSQL + Prisma ORM |
| Cache/Queues | Redis + BullMQ (ready) |
| Auth | JWT (Passport) |
| Payments | Stripe webhooks |
| Email | Resend |
| Social | Instagram Graph API (cron sync) |
| Docs | OpenAPI / Swagger |

## Module Map

```
src/
  modules/
    auth/           POST /auth/register, /auth/login
    users/          GET  /users/me
    menu/           GET  /menu, /menu/categories, /menu/:id
    orders/         POST /orders/draft, /checkout; GET /orders/me
    reservations/   GET  /reservations/slots; POST /reservations
    loyalty/        GET  /loyalty/me, /loyalty/tiers
    mood-board/     GET  /mood-board; POST /mood-board/sync
    payments/       POST /payments/webhook (Stripe)
    notifications/  Internal email service
```

## Data Flow

### Order Flow
1. `POST /orders/draft` — validate menu items, compute totals
2. `POST /orders/checkout` — create Stripe PaymentIntent
3. Stripe webhook `payment_intent.succeeded` — confirm order, award loyalty points, send email

### Reservation Flow
1. `GET /reservations/slots?date=&partySize=` — available time slots
2. `POST /reservations` — book slot, send confirmation email

### Loyalty Flow
1. Account created on user registration (Seed tier, 0 points)
2. Points earned on completed orders (10 pts per dollar)
3. Tier auto-upgrades at 200/500/1000 points

### Mood Board Flow
1. Cron job every 6 hours pulls Instagram media
2. Posts cached in `MoodBoardPost` table
3. `GET /mood-board` serves paginated gallery

## Security

- JWT bearer auth for protected routes
- Stripe webhook signature verification
- Webhook idempotency via `WebhookEvent` table
- Input validation via class-validator
- CORS restricted to frontend origin

## Deployment

- API: Railway / Fly.io on port 4000
- Database: Managed PostgreSQL
- Env vars: see `.env.example`
