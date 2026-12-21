# MEHR MARKET

MEHR MARKET is an Uzbek-language marketplace for affordable and free clothing exchange. It uses Next.js, Tailwind CSS, Supabase Auth/PostgreSQL/Storage, and OpenStreetMap.

## Run locally

1. Install packages with `npm install`.
2. Copy `.env.example` to `.env.local` and set your Supabase project URL, publishable key, secret key, and JWKS URL. The secret key is server-only: never add it to a `NEXT_PUBLIC_*` variable or commit it. The browser uses `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Set `NEXT_PUBLIC_SITE_URL` to `https://mehr-market.com` in the production environment.
3. In the Supabase SQL Editor, run `supabase/migrations/202611110001_mehr_market.sql`.
4. Enable phone authentication and configure an SMS provider in Supabase Auth.
5. Start the app using `npm run dev`, then visit `http://localhost:4028`.

The app intentionally does not seed sample listings or social-impact totals. Listings, orders, member counts, and impact statistics come from the connected database. Without working Supabase credentials the app displays an empty marketplace and disables authentication and writes.

The backend dependency `@supabase/server` provides stateless server-side auth utilities; use it in server handlers with the `SUPABASE_*` variables above. It complements the existing browser client and does not replace it.

The production metadata, `robots.txt`, and sitemap use `https://mehr-market.com` by default. To make the domain reachable, add it to your hosting provider and point its DNS records to that host; the browser location prompt requires HTTPS (or localhost) and the visitor's permission.

## First administrator

After registering and verifying the first administrator's phone number, find that user's UUID in Supabase Authentication and promote the profile from the SQL Editor:

```sql
update public.profiles
set role = 'admin'
where id = 'AUTH_USER_UUID';
```

Only administrators can change roles. Never put a Supabase service-role key in the browser or in `NEXT_PUBLIC_*` variables.

## Features

- Phone OTP sign-in and profile details
- Clothing listings with up to five photos, free/sale types, filters, and location coordinates
- Favorites, order requests, private order messages, delivery tracking, and reviews
- Free-clothing discovery, OpenStreetMap, moderation, reports, and database-derived statistics
- Row-level security for profiles, listings, orders, messages, reviews, reports, and image uploads
