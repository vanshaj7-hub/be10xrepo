# CareerNest

CareerNest is a modern, minimal student career platform for discovering **Internships**, **Full-time Jobs**, **Freelance Opportunities**, and **Hackathons** — powered by Supabase.

## Features

- Supabase Auth (email/password, session refresh, password reset)
- PostgreSQL tables with foreign keys, indexes, and RLS
- Supabase Storage for avatars and resumes
- Opportunity browse/filter, save, apply, and post flows
- Student dashboard, applications tracker, and profile management

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://jhgibxktdyulmukdoppk.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |
| `NEXT_PUBLIC_SITE_URL` | Public site URL for metadata |

## Supabase setup

1. Open the project: [Supabase dashboard](https://supabase.com/dashboard/project/jhgibxktdyulmukdoppk)
2. Go to **SQL Editor** and run [`supabase/migrations/20260809120000_careernest_schema.sql`](supabase/migrations/20260809120000_careernest_schema.sql)
3. In **Authentication → Providers**, keep Email enabled
4. Optional: under **Authentication → URL configuration**, add `http://localhost:3000/auth/callback` and your production callback URL

The migration creates:

- Tables: `profiles`, `opportunities`, `saved_opportunities`, `applications`
- Auth trigger to auto-create profiles
- Indexes + foreign keys
- RLS policies
- Storage buckets: `avatars` (public), `resumes` (private)
- Seed opportunities for demos

## App routes

| Route | Purpose |
|-------|---------|
| `/` | Marketing landing |
| `/auth/login` `/auth/signup` | Authentication |
| `/dashboard` | Student home |
| `/opportunities` | Browse + filter |
| `/opportunities/[id]` | Detail, save, apply |
| `/opportunities/new` | Post an opportunity |
| `/saved` | Saved opportunities |
| `/applications` | Application tracker |
| `/profile` | Profile + resume/avatar uploads |

## Tech stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Supabase (Auth, Postgres, Storage, RLS)

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |
