# User-Backend-main

This is a Next.js (v16+ App Router) app backed by Supabase.

## Setup

1. Copy `.env.local.example` (or edit `.env.local`) with your values:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://thonyylzfrtevhbfaslv.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_vwpGRWnFCt_rTMQbO3WDXw_72YOvsv9
   SUPABASE_SERVICE_ROLE_KEY=<your service role key>
   ```
   _The service role key is **secret** and must never be shipped to the client._

2. Install dependencies:
   ```bash
   npm install
   # or yarn / pnpm
   ```

3. Run the dev server:
   ```bash
   npm run dev
   ```

## Architecture

* `lib/supabaseClient.ts` – shared browser client (anon key)
* `lib/server.ts` – server helper that returns a Supabase client with the
  service‑role key and modern cookie helpers
* `app/api/bookings/route.ts` – example POST endpoint which ensures the user
  is authenticated, validates payload with [zod](https://zod.dev), checks for
  room conflicts and inserts a booking on behalf of the logged‑in user.
* `types/supabase.ts` – placeholder for your database schema; regenerate using
  `npx supabase gen types typescript` for full typing.

Most of the functionality is handled by Supabase; you can add further
API routes, server actions, or custom logic as needed.

## Important notes

* **Authentication enforcement** – API routes must check the session and use
  `session.user.id` instead of trusting a user_id from the request.
* **Server key usage** – server code must use the `SUPABASE_SERVICE_ROLE_KEY`
  (or `NEXT_PRIVATE_SUPABASE_SERVICE_ROLE_KEY`) rather than the anon key.
* **Cookie helpers** – `createServerClient` is configured with `getAll`/`setAll`
  helpers to avoid deprecation warnings and session issues.
* **Type safety** – run:
  ```bash
  npx supabase gen types typescript --schema public > types/supabase.ts
  ```
  and rebuild to get precise typing for your tables, inserts, etc.
* **Validation** – the example route uses `zod` for payload validation; apply
  similar schemas to other endpoints.

## Future enhancements

* Add more API routes (user management, webhooks, etc.)
* Implement RLS policies and adjust server logic accordingly
* Add migrations (via Supabase CLI)
* Deploy to Vercel/Netlify with environment variables configured

Feel free to extend this project as needed!