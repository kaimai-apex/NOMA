# NOMA TRAVEL

Boutique Southeast Asia tourism website for Nepal and Bhutan tours.

## Tech Stack

- **Next.js 14** (App Router, TypeScript)
- **Tailwind CSS** + shadcn/ui
- **Supabase** (Postgres, Auth, Storage)
- **Stripe** (Checkout + Webhooks)
- **Resend** (Transactional email)
- **Calendly** (Consultation booking)

## Getting Started

```bash
cd noma-travel
npm install
cp .env.local.example .env.local
# Fill in your environment variables
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

Copy `.env.local.example` to `.env.local` and configure:

- Supabase URL, anon key, and service role key
- Stripe publishable/secret keys and webhook secret
- Calendly URL
- Resend API key and email addresses
- Site URL

## Database Setup

1. Create a Supabase project
2. Run `supabase/schema.sql` in the SQL Editor
3. Run `supabase/seed.sql` to populate initial data
4. Set a user's role to `admin` in the `profiles` table for admin access

## Project Structure

- `app/` — Pages and API routes
- `components/` — UI components (layout, home, tours, booking, admin)
- `lib/` — Utilities, Supabase/Stripe/Resend clients, seed data
- `types/` — Shared TypeScript types
- `supabase/` — Database schema and seed SQL

## Features

- Homepage with hero, featured tours, destinations, testimonials
- Tour listing with filters and tour detail pages
- Booking flow with Stripe checkout (deposit or full payment)
- Contact form and newsletter signup
- Blog with dynamic posts
- User account (bookings, profile)
- Admin panel (tours, bookings, blog management)
- SEO (sitemap, robots, dynamic metadata)

## Deployment

Deploy to Vercel and configure all environment variables. Add Stripe webhook endpoint: `https://yourdomain.com/api/stripe/webhook`.
